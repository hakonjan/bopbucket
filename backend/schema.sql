-- Bopp Party backend (Supabase): the owner's task board, marks on games, and the anonymous events of the game.
-- Everyone may add events through log_events. Only the owner, signed in, may read or change anything. The one exception is texts, which everyone may read.
create schema if not exists private;
revoke all on schema private from public;

create table private.admins (user_id uuid primary key);
create function private.is_admin() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from private.admins where user_id = (select auth.uid())) $$;

create table public.tasks (
  id text primary key default gen_random_uuid()::text,
  title text not null check (length(title) between 1 and 200),
  note text not null default '' check (length(note) <= 4000),
  status text not null default 'backlog' check (status in ('backlog', 'doing', 'done')),
  "for" text not null default 'claude' check ("for" in ('me', 'claude')),
  who text not null default '',
  thread text not null default '',
  "by" text not null default 'Claude',
  "order" double precision not null default extract(epoch from now()),
  created timestamptz not null default now(),
  updated timestamptz not null default now()
);
create table public.game_marks (
  id text primary key check (id ~ '^[0-9a-f]{16}$'),
  hosted text check (hosted in ('me', 'friends', 'test')),
  name text check (length(name) <= 60),
  songs jsonb
);
create table public.settings (key text primary key, value text not null);
create table public.events (
  id uuid primary key,
  at timestamptz not null,
  event text not null,
  bucket text not null default '',
  props jsonb not null default '{}'
);
create index on public.events (at);
create index on public.events (bucket, event) where bucket <> '';

alter table private.admins enable row level security;
alter table public.tasks enable row level security;
alter table public.game_marks enable row level security;
alter table public.settings enable row level security;
alter table public.events enable row level security;
revoke all on public.tasks, public.game_marks, public.settings, public.events from anon, authenticated;
grant select, insert, update, delete on public.tasks, public.game_marks to authenticated;
grant select on public.settings, public.events to authenticated;
create policy owner on public.tasks for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy owner on public.game_marks for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy owner on public.settings for select to authenticated using ((select private.is_admin()));
create policy owner on public.events for select to authenticated using ((select private.is_admin()));

-- The game's texts that the owner changed in admin/texts. was is the text in index.html, text is what shows instead, {1} is a part the game fills in. Everybody reads them, because the game does.
create table public.texts (
  lang text not null check (lang in ('is', 'en')),
  was text not null check (octet_length(was) between 1 and 2600),
  text text not null check (length(text) between 0 and 3000),
  updated timestamptz not null default now(),
  primary key (lang, was)
);
alter table public.texts enable row level security;
revoke all on public.texts from anon, authenticated;
grant select on public.texts to anon, authenticated;
grant insert, update, delete on public.texts to authenticated;
create policy everyone_reads on public.texts for select to anon, authenticated using (true);
create policy owner_adds on public.texts for insert to authenticated with check ((select private.is_admin()));
create policy owner_changes on public.texts for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy owner_removes on public.texts for delete to authenticated using ((select private.is_admin()));

-- How much the game sent, per hour. Nothing about who. Only for the flood limit below.
create table private.traffic (hour timestamptz primary key, events integer not null, bytes bigint not null);

-- The only door for the game: it can add events, up to 100 at a time, and never read them.
-- Flood limit: 20,000 events and 20 MB an hour, 60 MB a day, and nothing more once the table is 350 MB (the free plan stops at 500 MB for everything).
-- The busiest real hour until 2026-12-30 was 1,875 events and 1.1 MB. What is over the limit is dropped without an error, so a game never notices.
create function public.log_events(batch jsonb) returns void language plpgsql security definer set search_path = '' as $$
declare
  n integer; size bigint := length(batch::text); this_hour timestamptz := date_trunc('hour', now());
begin
  if jsonb_typeof(batch) is distinct from 'array' then raise exception 'bad batch'; end if;
  n := jsonb_array_length(batch);
  if n > 100 then raise exception 'bad batch'; end if;
  if n = 0 or size > 620000 or pg_total_relation_size('public.events') > 350 * 1024 * 1024::bigint or (
    select coalesce(sum(t.events) filter (where t.hour = this_hour), 0) + n > 20000 or coalesce(sum(t.bytes) filter (where t.hour = this_hour), 0) + size > 20000000
      or coalesce(sum(t.bytes), 0) + size > 60000000
    from private.traffic t where t.hour > now() - interval '24 hours') then return; end if;
  insert into private.traffic as t (hour, events, bytes) values (this_hour, n, size)
  on conflict (hour) do update set events = t.events + excluded.events, bytes = t.bytes + excluded.bytes;
  insert into public.events (id, at, event, bucket, props)
  select (e->>'id')::uuid,
    case when (e->>'at')::timestamptz between now() - interval '1 day' and now() + interval '5 minutes' then (e->>'at')::timestamptz else now() end,
    e->>'event', coalesce(e->>'bucket', ''), coalesce(e->'props', '{}')
  from jsonb_array_elements(batch) e
  where e->>'event' ~ '^\$?[a-z_]{1,40}$' and coalesce(e->>'bucket', '') ~ '^([0-9a-f]{16})?$'
    and jsonb_typeof(coalesce(e->'props', '{}')) = 'object' and length(e::text) <= 6000
  on conflict (id) do nothing;
end $$;

create function private.num(v text) returns double precision language sql immutable set search_path = '' as
$$ select case when v ~ '^-?\d{1,12}(\.\d+)?$' then v::double precision end $$;
create function private.secs(t timestamptz) returns bigint language sql immutable set search_path = '' as
$$ select coalesce(floor(extract(epoch from t)), 0)::bigint $$;

-- Everything the overview needs, in one answer: games per round, visits per hour, problems per hour, what players say,
-- and the Buckets that somebody wrote about although no song was played in them.
-- Feedback sent outside a Bucket (start screen, after leaving) belongs to the last Bucket of the same visit in the 12 hours before. Then sent_after is true.
create function public.overview() returns jsonb language sql stable set search_path = '' as $$
with real as (
  select *, greatest(1, coalesce(private.num(props->>'round'), 1))::int as round,
    case when at > now() - interval '62 days' then private.secs(date_trunc('hour', at)) else 0 end as h
  from public.events where at > now() - interval '2 years' and coalesce(props->>'timezone', '') not in ('UTC', 'Etc/UTC')
), rounds as (
  select bucket, round, private.secs(min(at) filter (where event in ('game_started', 'song_played'))) as start,
    private.secs(max(at) filter (where event = 'song_played')) as last_song,
    coalesce(max(private.num(props->>'people')) filter (where event in ('bucket_size', 'song_played')), 0) as people,
    coalesce(max(private.num(props->>'songs')) filter (where event = 'bucket_size'), 0) as songs,
    count(*) filter (where event = 'song_played') as played,
    coalesce(round(percentile_cont(0.5) within group (order by private.num(props->>'seconds_to_reveal')) filter (where event = 'card_revealed')), 0) as reveal
  from real where bucket <> '' group by bucket, round having count(*) filter (where event = 'song_played') > 0
), buckets as (
  select bucket, private.secs(min(at) filter (where event = 'bucket_created')) as created, private.secs(min(at) filter (where event = 'joined')) as joined,
    private.secs(max(at) filter (where event = 'bucket_deleted')) as closed, private.secs(max(at) filter (where props->>'role' = 'host')) as seen,
    coalesce(max(props->>'bucket_name') filter (where event = 'bucket_created'), '') as name,
    count(*) filter (where event = 'bucket_created' and props->>'own_name' = 'true') as own,
    coalesce(jsonb_agg(jsonb_build_array(round, private.secs(at)) order by at) filter (where event = 'new_round'), '[]') as again
  from real where bucket <> '' group by bucket
), visits as (
  select h, count(*) filter (where event = '$pageview') as visits, count(*) filter (where event = '$pageview' and props->>'by_link_or_qr' = 'true') as invited,
    count(*) filter (where event = 'bucket_created') as created
  from real where event in ('$pageview', 'bucket_created') group by h
), problems as (
  select h, case event when 'pin_tried' then 'Pin did not work' when 'search_failed' then 'Song search failed' when 'searched' then 'Search found nothing' when 'clip_failed' then 'Song would not play'
    when 'clip_blocked' then 'Browser blocked the sound' when 'connection_lost' then 'Lost connection' when 'ai_failed' then 'AI did not answer' when 'photo_failed' then 'Photo would not open' else 'Error in the code' end as problem, count(*) as times
  from real where event in ('search_failed', 'clip_failed', 'clip_blocked', 'connection_lost', 'ai_failed', 'photo_failed', 'error')
    or (event = 'pin_tried' and props->>'result' <> 'ok') or (event = 'searched' and private.num(props->>'results') = 0) group by 1, 2
), said as (
  select s.at, s.event, s.props, coalesce(nullif(s.bucket, ''), v.bucket, '') as bucket, s.bucket = '' and v.bucket is not null as sent_after,
    s.event = 'feedback_rating' and exists (select 1 from public.events w where w.event = 'feedback' and w.at between s.at and s.at + interval '1 hour'
      and w.props->>'visit' = s.props->>'visit' and w.props->>'rating' = s.props->>'rating') as has_words
  from (select * from public.events where at > now() - interval '2 years' and event in ('feedback', 'feedback_rating') and coalesce(props->>'test', '') <> 'true' order by at desc limit 500) s
  left join lateral (select e.bucket from public.events e where s.bucket = '' and e.bucket <> '' and e.at between s.at - interval '12 hours' and s.at
    and e.props->>'visit' = s.props->>'visit' order by e.at desc limit 1) v on true
), no_songs as (
  select e.bucket, private.secs(min(e.at)) as first, coalesce(max(private.num(props->>'people')) filter (where event = 'bucket_size'), 0) as people,
    coalesce(max(private.num(props->>'songs')) filter (where event = 'bucket_size'), 0) as songs, private.secs(max(at) filter (where event = 'bucket_deleted')) as closed,
    private.secs(min(at) filter (where event = 'joined')) as joined, private.secs(max(at)) as seen, coalesce(max(props->>'bucket_name') filter (where event = 'bucket_created'), '') as name
  from public.events e where e.bucket in (select bucket from said where bucket <> '') and e.bucket not in (select bucket from rounds) group by e.bucket
)
select jsonb_build_array(
  coalesce((select jsonb_agg(jsonb_build_array(r.bucket, r.start, r.last_song, r.people, r.songs, r.played, r.reveal, r.round, b.created, b.joined, b.closed, b.seen, b.again, b.name, b.own) order by r.start desc) from rounds r join buckets b using (bucket)), '[]'),
  coalesce((select jsonb_agg(jsonb_build_array(h, visits, invited, created) order by h) from visits), '[]'),
  coalesce((select jsonb_agg(jsonb_build_array(h, problem, times) order by h) from problems), '[]'),
  coalesce((select jsonb_agg(jsonb_build_array(private.secs(at), event, left(props->>'text', 1000), coalesce(props->>'rating', ''), coalesce(props->>'role', ''), coalesce(props->>'$os', ''), bucket,
    case when jsonb_typeof(props->'about') = 'array' then (select string_agg(a, ', ') from jsonb_array_elements_text(props->'about') a) else '' end, sent_after, has_words) order by at desc) from said), '[]'),
  coalesce((select jsonb_agg(jsonb_build_array(bucket, first, people, songs, closed, joined, seen, name)) from no_songs), '[]'))
$$;

-- One game: how it was hosted, and every song with its time.
create function public.game_songs(game text) returns jsonb language sql stable set search_path = '' as $$
select jsonb_build_array(
  coalesce((select jsonb_build_array(jsonb_build_array(coalesce(props->>'$device_type', ''), coalesce(props->>'points', ''))) from public.events where bucket = game and event = 'bucket_created' order by at limit 1), '[]'),
  coalesce((select jsonb_agg(jsonb_build_array(round, n, at, song, artist, reveal) order by round, n) from (
    select greatest(1, coalesce(private.num(props->>'round'), 1)) as round, private.num(props->>'song_number') as n, private.secs(min(at) filter (where event = 'song_played')) as at,
      coalesce(max(props->>'song'), '') as song, coalesce(max(props->>'artist'), '') as artist, min(private.num(props->>'seconds_to_reveal')) filter (where event = 'card_revealed') as reveal
    from public.events where bucket = game and event in ('song_played', 'card_revealed') group by 1, 2 having count(*) filter (where event = 'song_played') > 0) s), '[]'))
$$;

-- Beta testers: hosts in Iceland who played, and the name, email and phone some of them left to get the game for free later.
-- n is given when the first game is really played, so opening the game costs no number. id is random and made on the host's device. No Bucket is noted here.
-- Only the owner, signed in, can read it. The game can only write, through the two functions below.
create table public.beta_testers (
  id uuid primary key,
  n integer unique,
  name text check (length(name) between 1 and 80),
  email text check (length(email) between 5 and 120),
  phone text check (phone ~ '^\+[0-9]{7,15}$'),
  at timestamptz not null default now(),
  played timestamptz,
  answers jsonb check (answers is null or jsonb_typeof(answers) = 'object'),
  answered timestamptz
);
alter table public.beta_testers enable row level security;
revoke all on public.beta_testers from anon, authenticated;
grant select on public.beta_testers to authenticated;
create policy owner on public.beta_testers for select to authenticated using ((select private.is_admin()));

-- The next number in line, and the phone number from settings (key beta_sms), which must not be in this public file. It only looks. "counts" is from the first version and does nothing.
create function public.beta_host(counts boolean) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('n', (select coalesce(max(n), 0) + 1 from public.beta_testers), 'sms', (select value from public.settings where key = 'beta_sms'))
$$;
-- The table can't grow over 50 MB, so a flood can't fill the database. Withdrawing always works.
-- Saves what a host typed. Sent again it replaces the old answer, and with an empty name it takes the answer back.
create function public.beta_join(tester uuid, name text, email text, phone text) returns void language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
begin
  if trim(coalesce(beta_join.name, '')) = '' then
    update public.beta_testers t set name = null, email = null, phone = null where t.id = tester;
    return;
  end if;
  if not exists (select 1 from public.beta_testers t where t.id = tester) and (select count(*) from public.beta_testers t where t.at > now() - interval '1 hour') >= 200 then
    raise exception 'too many';
  end if;
  if pg_total_relation_size('public.beta_testers') > 50 * 1024 * 1024 then raise exception 'too many'; end if;
  insert into public.beta_testers as t (id, name, email, phone) values (tester, trim(beta_join.name), trim(beta_join.email), beta_join.phone)
  on conflict (id) do update set name = excluded.name, email = excluded.email, phone = excluded.phone;
end $$;
-- The game calls this once per device, at the third song of a game with two people or more. One at a time, so no number is given twice.
create function public.beta_played(tester uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(7102);
  if (select count(*) from public.beta_testers t where t.played > now() - interval '1 hour') >= 200 then raise exception 'too many'; end if;
  if pg_total_relation_size('public.beta_testers') > 50 * 1024 * 1024 then raise exception 'too many'; end if;
  insert into public.beta_testers as t (id, n, played) values (tester, (select coalesce(max(b.n), 0) + 1 from public.beta_testers b), now())
  on conflict (id) do update set n = excluded.n, played = excluded.played where t.n is null;
end $$;

-- The number a device got.
create function public.beta_number(tester uuid) returns integer language sql stable security definer set search_path = '' as $$
  select t.n from public.beta_testers t where t.id = tester
$$;
-- What a host said after the first game. The game sends all answers each time. Only a host who has played can answer.
create function public.beta_answer(tester uuid, answers jsonb) returns void language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
begin
  if jsonb_typeof(beta_answer.answers) is distinct from 'object' then raise exception 'bad answers'; end if;
  if pg_total_relation_size('public.beta_testers') > 50 * 1024 * 1024 then raise exception 'too many'; end if;
  update public.beta_testers t set answered = now(), answers = (
    select coalesce(jsonb_object_agg(e.key, left(e.value, 2000)), '{}') from jsonb_each_text(beta_answer.answers) e
    where e.key in ('fun', 'funwhy', 'who', 'where', 'best', 'again', 'tech', 'better', 'money', 'other') and e.value <> '')
  where t.id = tester and t.n is not null;
end $$;

-- For a weekly backup, which is off until the owner has chosen a place for it. PostHog keeps its copy of the events for one year only, so they are in it too.
-- A key opens it once, for 10 minutes. Only its SHA-256 is written here, by whoever makes the backup, signed in to the database:
-- insert into private.backup_keys values ('<sha256 of the key, hex>', now() + interval '10 minutes')
create table private.backup_keys (hash text primary key check (hash ~ '^[0-9a-f]{64}$'), until timestamptz not null);
create function public.backup(key text) returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  delete from private.backup_keys k where k.hash = encode(sha256(convert_to(backup.key, 'UTF8')), 'hex') and k.until > now();
  if not found then raise exception 'no'; end if;
  return jsonb_build_object('at', now(),
    'beta_testers', (select coalesce(jsonb_agg(to_jsonb(t) order by t.at), '[]') from public.beta_testers t),
    'tasks', (select coalesce(jsonb_agg(to_jsonb(t) order by t.created), '[]') from public.tasks t),
    'game_marks', (select coalesce(jsonb_agg(to_jsonb(t) order by t.id), '[]') from public.game_marks t),
    'settings', (select coalesce(jsonb_agg(to_jsonb(t) order by t.key), '[]') from public.settings t),
    'texts', (select coalesce(jsonb_agg(to_jsonb(t) order by t.lang, t.was), '[]') from public.texts t));
end $$;

-- The events for the same backup, 5,000 at a time, oldest first. The same key opens it, and still works afterwards, so read the events before calling backup().
create function public.backup_events(key text, after_at timestamptz default '-infinity', after_id uuid default '00000000-0000-0000-0000-000000000000') returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not exists (select 1 from private.backup_keys k where k.hash = encode(sha256(convert_to(backup_events.key, 'UTF8')), 'hex') and k.until > now()) then raise exception 'no'; end if;
  return (select coalesce(jsonb_agg(to_jsonb(p) order by p.at, p.id), '[]') from (
    select e.* from public.events e where e.at >= after_at and (e.at, e.id) > (after_at, after_id) order by e.at, e.id limit 5000) p);
end $$;

-- What the Privacy page promises: events, and answers without a name, are deleted after five years. The newest beta number stays, so none is given twice.
create function private.tidy() returns void language sql set search_path = '' as $$
  delete from public.events where at < now() - interval '5 years';
  delete from public.beta_testers where name is null and greatest(at, played, answered) < now() - interval '5 years'
    and (n is null or n < (select max(b.n) from public.beta_testers b));
  delete from private.traffic where hour < now() - interval '60 days';
  delete from private.backup_keys where until < now();
$$;
create extension if not exists pg_cron;
select cron.schedule('tidy', '17 4 * * *', 'select private.tidy()');

grant usage on schema private to authenticated;
revoke all on private.admins, private.traffic, private.backup_keys from anon, authenticated;
revoke execute on all functions in schema private from public;
grant execute on function private.is_admin(), private.num(text), private.secs(timestamptz) to authenticated;
revoke execute on function public.overview(), public.game_songs(text), public.log_events(jsonb) from public, anon, authenticated;
grant execute on function public.overview(), public.game_songs(text) to authenticated;
grant execute on function public.log_events(jsonb) to anon, authenticated;
revoke execute on function public.beta_host(boolean), public.beta_join(uuid, text, text, text), public.beta_played(uuid), public.beta_number(uuid), public.beta_answer(uuid, jsonb) from public;
grant execute on function public.beta_host(boolean), public.beta_join(uuid, text, text, text), public.beta_played(uuid), public.beta_number(uuid), public.beta_answer(uuid, jsonb) to anon, authenticated;
revoke execute on function public.backup(text), public.backup_events(text, timestamptz, uuid) from public, authenticated;
grant execute on function public.backup(text), public.backup_events(text, timestamptz, uuid) to anon;
