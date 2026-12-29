-- Bopify backend (Supabase): the owner's task board, marks on games, and the anonymous events of the game.
-- Everyone may add events through log_events. Only the owner, signed in, may read or change anything.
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

-- The only door for the game: it can add events, up to 100 at a time, and never read them.
create function public.log_events(batch jsonb) returns void language plpgsql security definer set search_path = '' as $$
begin
  if jsonb_typeof(batch) <> 'array' or jsonb_array_length(batch) > 100 then raise exception 'bad batch'; end if;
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

-- The hello to beta testers: gives a new host the next number, and the phone number from settings (key beta_sms), which must not be in this public file.
-- With counts = false it only looks. More than 200 in an hour are not counted.
create table private.beta_hosts (n integer generated always as identity primary key, at timestamptz not null default now());
alter table private.beta_hosts enable row level security;
revoke all on private.beta_hosts from public, anon, authenticated;
create function public.beta_host(counts boolean) returns jsonb language plpgsql security definer set search_path = '' as $$
declare num integer;
begin
  if counts and (select count(*) from private.beta_hosts where at > now() - interval '1 hour') < 200 then
    insert into private.beta_hosts default values returning n into num;
  else
    select coalesce(max(n), 0) + 1 into num from private.beta_hosts;
  end if;
  return jsonb_build_object('n', num, 'sms', (select value from public.settings where key = 'beta_sms'));
end $$;

grant usage on schema private to authenticated;
revoke all on private.admins from anon, authenticated;
revoke execute on all functions in schema private from public;
grant execute on function private.is_admin(), private.num(text), private.secs(timestamptz) to authenticated;
revoke execute on function public.overview(), public.game_songs(text), public.log_events(jsonb) from public, anon, authenticated;
grant execute on function public.overview(), public.game_songs(text) to authenticated;
grant execute on function public.log_events(jsonb) to anon, authenticated;
revoke execute on function public.beta_host(boolean) from public;
grant execute on function public.beta_host(boolean) to anon, authenticated;
