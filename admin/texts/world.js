/* The game behind the glass: the real page, in frames, brought to any screen in a second or two and then stopped there.
Nothing leaves this page: the relays, Apple, the AI, the sound and the clock are all made here, so no game, no count and no message is real.
index.html calls edits() from its first script, before the game starts (only in a frame with data-edit) */
const World=(()=>{
const S=sessionStorage,rooms=document.createElement('div'),frames={};let words={is:{},en:{}},saw=()=>{},ready=()=>{};

/* ---- the clock: runs fast on the way to a screen, and stands still while texts are being changed ---- */
const clock={at:Date.now(),last:performance.now(),speed:1,q:new Map,n:0};
function pump(){const r=performance.now(),to=clock.at+Math.min(60,r-clock.last)*clock.speed;clock.last=r;if(!clock.speed)return;
  for(let i=0;i<800;i++){let first=null;for(const x of clock.q.values())if(x.t<=to&&(!first||x.t<first.t||x.t===first.t&&x.id<first.id))first=x;if(!first)break;
    clock.at=Math.max(clock.at,first.t);if(first.every!=null)first.t=clock.at+Math.max(4,first.every);else clock.q.delete(first.id);
    if(!first.w.frameElement){clock.q.delete(first.id);continue}try{first.f(...first.a)}catch(e){console.error(e)}}
  clock.at=to}
setInterval(pump,8);
const timer=(w,f,ms,a,every)=>{const id=++clock.n;clock.q.set(id,{id,w,f,a,t:clock.at+(+ms||0),every});return id};

/* ---- the relays ---- */
let kept=new Map,lines=new Set;const fits=(p,t)=>{const a=p.split('/'),b=t.split('/');return a.length===b.length&&a.every((x,i)=>x==='+'||x===b[i])};
const relay=w=>({connect(){const on={},subs=[],later=f=>w.setTimeout(f,0),tell=(e,...a)=>(on[e]||[]).forEach(f=>f(...a)),c={connected:false,
  on(e,f){(on[e]||=[]).push(f);return c},subscribe(t,o,cb){for(const x of[t].flat()){subs.push(x);for(const[k,m]of kept)if(fits(x,k))later(()=>tell('message',k,m,{retain:true}))}if(typeof o==='function')o();later(()=>cb?.())},
  publish(t,m,o={},cb){if(o.retain)m?kept.set(t,m):kept.delete(t);for(const l of lines)if(l.c.connected&&l.subs.some(s=>fits(s,t)))l.later(()=>l.tell('message',t,m,{retain:false}));later(()=>cb?.())},
  end(){c.connected=false;lines.delete(l)}},l={c,subs,later,tell};lines.add(l);later(()=>{c.connected=true;tell('connect')});return c}});

/* ---- Apple, the AI and the sound ---- */
const IMG='https://is1-ssl.mzstatic.com/image/thumb/';
const SONGS=[['1422648513','Dancing Queen','ABBA','ABBA Gold','1976','Pop','Music115/v4/60/f8/a6/60f8a6bc-e875-238d-f2f8-f34a6034e6d2/14UMGIM07615.rgb.jpg'],['1517447333','Wonderwall','Oasis',"(What's the Story) Morning Glory?",'1995','Indie Rock','Music113/v4/04/92/e0/0492e08b-cbcc-9969-9ad6-8f5a0888068c/5051961007107.jpg'],
['300205693',"It's Oh So Quiet",'Björk','Post','1995','Pop','Music116/v4/69/62/1c/69621c9a-514f-00cf-1de6-6e49f004fb28/075596174060.jpg'],['1444221569','Lose Yourself','Eminem','8 Mile','2002','Hip-Hop/Rap','Music125/v4/88/8e/5d/888e5d4e-a2a4-aa18-3f5f-e259f0bb8a49/00606949350826.rgb.jpg'],
['83445997','Like a Prayer','Madonna','Like a Prayer','1989','Pop','Music114/v4/20/3c/f5/203cf53d-689e-528f-29d7-ba33758254aa/mzi.rotbotfl.jpg'],['201274644','Crazy in Love','Beyoncé','Dangerously in Love','2003','Pop','Music/03/c5/d4/mzi.ldvrmhxt.jpg'],
['829910927','A Sky Full of Stars','Coldplay','Ghost Stories','2014','Alternative','Features125/v4/60/90/ad/6090adc3-8863-861d-afcc-23c55c6fe5da/dj.vmtulfyu.jpg'],['1590036021','Easy On Me','Adele','30','2021','Pop','Music115/v4/73/6d/7c/736d7cfb-c79d-c9a9-4170-5e71d008dea1/886449666430.jpg'],
['159294478','Man In the Mirror','Michael Jackson','Bad','1987','Pop','Music125/v4/3d/9d/38/3d9d3811-71f0-3a0e-1ada-3004e56ff852/827969428726.jpg'],['1410128960',"Flash's Theme",'Queen','Flash Gordon','1980','Rock','Music115/v4/dd/bb/58/ddbb5893-9d3d-bdc2-761d-b037ffe1e608/00720616120328.rgb.jpg']];
const raw=s=>({wrapperType:'track',trackId:+s[0],artistId:+s[0],trackName:s[1],artistName:s[2],collectionName:s[3],releaseDate:s[4]+'-01-01',primaryGenreName:s[5],artworkUrl100:IMG+s[6]+'/100x100bb.jpg',previewUrl:'https://audio-ssl.itunes.apple.com/'+s[0]+'.m4a',trackViewUrl:'https://music.apple.com/us/song/'+s[0]});
const song=(i,pid,j=1,n=0)=>{const s=SONGS[i];return{i:'song'+i+pid,t:s[1],a:s[2],al:s[3],y:s[4],p:'https://audio-ssl.itunes.apple.com/'+s[0]+'.m4a',art:IMG+s[6]+'/600x600bb.jpg',u:'https://music.apple.com/us/song/'+s[0],s:'a',id:s[0],g:s[5],pid,j,by:PEOPLE.find(p=>p.pid===pid)?.n||'',r:n}};
function apple(url){const u=new URL(url),q=(u.searchParams.get('term')||'').toLowerCase(),id=u.searchParams.get('id');if(/zzz/.test(q))return Promise.resolve({results:[]});
  if(u.searchParams.get('entity')==='musicArtist')return Promise.resolve({results:SONGS.map(s=>({wrapperType:'artist',artistName:s[2],artistId:+s[0],primaryGenreName:s[5]}))});
  // an id nobody knows gets a song too, so the suggestions are full
  if(id)return Promise.resolve({results:id.split(',').map((x,i)=>({...raw(SONGS.find(s=>s[0]===x)||SONGS[i%SONGS.length]),trackId:+x,previewUrl:'https://audio-ssl.itunes.apple.com/'+x+'.m4a'}))});
  const hit=SONGS.filter(s=>q.includes(s[2].toLowerCase())||q.includes(s[1].toLowerCase()));return Promise.resolve({results:(hit.length?hit:SONGS).map(raw)})}
const answer=(w,x)=>Promise.resolve(new w.Response(typeof x==='string'?x:JSON.stringify(x),{status:200}));
function fetched(w,real,url,o){url=String(url);if(/vendor\/songs\.json/.test(url))return real(url,o);if(/pollinations/.test(url))return answer(w,SONGS.map(s=>s[2]+' | '+s[1]+' | '+s[4]).join('\n'));
  if(/beta_host/.test(url))return answer(w,{n:12,sms:'5550000'});if(/rpc\//.test(url))return answer(w,'null');return Promise.reject(new w.TypeError('not in the editor'))}
function silence(w){const M=w.HTMLMediaElement.prototype,all=new WeakMap,of=m=>{if(!all.has(m))all.set(m,{src:'',was:0,t0:0,on:false,end:false,n:0});return all.get(m)},emit=(m,...l)=>{for(const e of l)w.setTimeout(()=>m.dispatchEvent(new w.Event(e)),0)};
  const now=x=>Math.min(30,x.was+(x.on?(clock.at-x.t0)/1000:0)),def=(k,get,set)=>Object.defineProperty(M,k,{configurable:true,get(){return get(of(this))},set(v){set?.(of(this),v,this)}}),halt=x=>{x.was=now(x);x.on=false;x.n++};
  def('src',x=>x.src,(x,v)=>{halt(x);x.src=v;x.was=0;x.end=false});def('duration',()=>30);def('readyState',()=>4);def('paused',x=>!x.on);def('ended',x=>x.end);def('error',()=>null);
  def('currentTime',now,(x,v,m)=>{x.was=+v||0;x.t0=clock.at;x.end=false;if(x.on){x.on=false;m.play()}});
  M.load=function(){};M.pause=function(){const x=of(this);if(!x.on)return;halt(x);emit(this,'pause')};
  M.play=function(){const x=of(this),m=this;if(x.on)return Promise.resolve();if(x.end){x.was=0;x.end=false}x.on=true;x.t0=clock.at;const n=++x.n;emit(m,'play','playing');
    const beat=()=>{if(x.n!==n)return;if(now(x)>=30){x.was=30;x.on=false;x.end=true;return emit(m,'pause','ended')}m.dispatchEvent(new w.Event('timeupdate'));w.setTimeout(beat,250)};w.setTimeout(beat,250);return Promise.resolve()}}

/* ---- called by the game's own page, in every frame ---- */
window.edits=(w,seat)=>{const d=w.document,real=w.fetch.bind(w),D=w.Date;
  w.Date=class extends D{constructor(...a){a.length?super(...a):super(Math.round(clock.at))}static now(){return Math.round(clock.at)}};
  const born=clock.at;w.performance.now=()=>clock.at-born;
  w.setTimeout=(f,ms,...a)=>timer(w,f,ms,a);w.setInterval=(f,ms,...a)=>timer(w,f,ms,a,+ms||0);w.clearTimeout=w.clearInterval=id=>{clock.q.delete(id)};
  const move=w.Element.prototype.animate;w.Element.prototype.animate=function(...a){const x=move.apply(this,a);if(clock.speed>1)x.playbackRate=clock.speed;return x};
  w.fetch=(u,o)=>fetched(w,real,u,o);w.BROKERS=['here'];silence(w);
  const write=w.CanvasRenderingContext2D.prototype.fillText;w.CanvasRenderingContext2D.prototype.fillText=function(t,...a){(w.drawn||=new Set).add(String(t));return write.call(this,t,...a)};
  w.saw=(...a)=>saw(seat,...a);
  w.TEXTS=new Promise(ok=>{const look=setInterval(()=>{const g=d.getElementById('game');if(!g||!w.mqtt||d.readyState==='loading')return;clearInterval(look);w.mqtt=relay(w);w.apple1=apple;
    const s=g.textContent,i=s.lastIndexOf('}');g.textContent=s.slice(0,i).replace('function jsonp(','const jsonp=u=>apple1(u);function jsonp1(')+'\nwindow.__e=x=>eval(x);\n}';ok(words);setTimeout(()=>ready(seat,w))},5)})};

/* ---- steps ---- */
const PEOPLE=[{pid:'leoleoleo1',n:'Leo'},{pid:'miamiamia1',n:'Mia'},{pid:'jonjonjon1',n:'Jón'},{pid:'annaanna12',n:'Anna'}],ME=PEOPLE[3];
const face=i=>{const c=document.createElement('canvas');c.width=c.height=240;const x=c.getContext('2d'),[a,b]=[['#dcb0f5','#7a2f98'],['#fff3df','#6b3459'],['#6b3459','#fff3df'],['#7a2f98','#efdcfa']][i%4];x.fillStyle=a;x.fillRect(0,0,240,240);x.fillStyle=b;x.beginPath();x.arc(120,95,44,0,7);x.fill();x.beginPath();x.arc(120,240,85,0,7);x.fill();return c.toDataURL('image/jpeg',.8)};
const FACES=PEOPLE.map((_,i)=>face(i));
let run=0,lang='is',phone=false;class Old extends Error{}
const nap=ms=>new Promise(ok=>setTimeout(ok,ms));
async function until(f,ms=9000){const mine=run,t=performance.now();for(;;){if(mine!==run)throw new Old;let v;try{v=f()}catch{}if(v)return v;if(performance.now()-t>ms)throw Error('never came: '+f);await nap(12)}}
const pass=async ms=>{const t=clock.at+ms;await until(()=>clock.at>=t)}; // time in the game, not here
const W=s=>frames[s].contentWindow,$=(s,id)=>W(s).document.getElementById(id),E=(s,x)=>W(s).__e(x),give=(s,f,...a)=>E(s,'('+f+')')(...a);
const seed=(s,o)=>{for(const[k,v]of Object.entries(o))S.setItem('seat:'+s+':l:'+k,JSON.stringify(v))},read=(s,k)=>JSON.parse(S.getItem('seat:'+s+':l:'+k)||'null');
const empty=()=>{for(const k of Object.keys(S))if(/^seat:(host|player):/.test(k))S.removeItem(k)};
function open(seat,hash=''){frames[seat]?.remove();const f=frames[seat]=document.createElement('iframe'),big=seat==='host'&&!phone;f.dataset.seat=seat;f.dataset.edit='1';f.dataset.device=big?'laptop':'phone';f.title=seat==='host'?'Host':'Player';f.style.width=(big?1280:390)+'px';f.style.height=(big?720:760)+'px';
  f.src=new URL('../../?test',location.href).href+(hash&&'#'+hash);rooms.append(f);return until(()=>W(seat).__e&&W(seat).document.body.dataset.on,20000)}
const KNOWS={hello:1,betaDone:1,tour:1,tourP:1,waited:1,turned:1,music:0};
const BEGIN={is:'Föstudagspartí',en:'Friday party'};
// the host makes a game, with people in it or not
async function host({who=3,knows={},pts=true,each=2}={}){seed('host',{...KNOWS,lang,...knows});await open('host');const e=x=>E('host',x);$('host','begin').click();await until(()=>!$('host','create').hidden);
  $('host','bname').value=BEGIN[lang];for(let i=0;i<20&&+$('host','eachN').textContent.match(/\d+/)>each;i++)$('host','eachLess').click();if(!pts)$('host','ptsPick').querySelectorAll('button')[1].click();
  $('host','startB').click();await until(()=>!$('host','host').hidden&&e('online()'));for(let i=0;i<who;i++)enter(i);if(who)e('wasIn=new Set(around().map(x=>x.p));shout=""');await pass(300)}
const room=()=>read('host','host');
function enter(i,done=1,ask){const p=PEOPLE[i],l=[song(i*2,p.pid),song(i*2+1,p.pid)].map((s,r)=>({...s,r,...(ask?{k:1}:{})}));give('host','o=>receivePhoto(o)',{...p,img:FACES[i],rd:0,j:1,...(done?{done:1}:{}),...(ask?{ask:2}:{})});if(done||ask)for(const s of l)give('host','o=>receive(o)',s)}
// Anna's phone. In: with her songs, or still on one of the steps
async function guest({is='in',knows={},songs=2}={}){const r=room(),k={...KNOWS,lang,pid:ME.pid,...knows};if(is!=='welcome'&&is!=='name')Object.assign(k,{name:'Anna'});
  const mine=[song(6,ME.pid),song(7,ME.pid)].slice(0,songs).map((s,i)=>({...s,r:i}));
  if(is==='in')Object.assign(k,{photo:FACES[3],['joined:'+r]:1,['stay:'+r]:1,['visit:'+r]:1,['done:'+r]:1,['mine:'+r]:mine});if(is==='songs')Object.assign(k,{['joined:'+r]:1,['stay:'+r]:1,['visit:'+r]:1,['picks:'+r]:mine});
  seed('player',k);await open('player',r);await until(()=>E('player','newsV'));await pass(400);if(is==='name'||is==='photo'){$('player','toName').click();await pass(200)}if(is==='photo'){$('player','name').value='Anna';$('player','toPhoto').click();await pass(300)}
  if(is==='in')await until(()=>E('host',"!!doneIn['"+ME.pid+"']"))}
const KIND={song:0,artist:1,album:2,year:3,player:4,decade:5};
async function play(kind='song',stop=''){const e=x=>E('host',x);if(!e('!!cur')){$('host',$('host','go').offsetWidth?'go':'show').click();await until(()=>$('host','lenD').open||e('!!cur'));if($('host','lenD').open){e('pickKind=()=>'+KIND[kind]);$('host','lenGo').click()}}
  await until(()=>e('!!cur'));if(stop==='first'){await pass(500);return until(()=>!frames.player||E('player','opening'))}await until(()=>e('!opening'));await pass(2500);if(frames.player)await until(()=>E('player','!opening&&liveQ===info.live?.q&&!dealing'))}
// two of them know it, and the third one doesn't
const guesses=()=>E('host',"(()=>{const k=KINDS[cur.kind][0],a={song:cur.t,artist:cur.a,album:cur.al,year:cur.y,decade:decadeOf(cur.y),player:cur.names[0]}[k];for(const[p,x]of[['leoleoleo1',a],['annaanna12',a],['miamiamia1',k==='year'?'1960':'?']])if(people[p])receiveGuess(p,{q:round.q,a:String(x),t:4+Math.random()*9})})()");
async function reveal(){const e=x=>E('host',x);if(e('pts'))guesses();e('round&&(round.late=1)');await until(()=>{e('!revealed&&turnCard(true)');return e('!!revealed')});await pass(1300);if(frames.player)await until(()=>E('player','!!cur&&shown'));await pass(600)}
async function board(){await until(()=>{E('host',"stage!=='board'&&stage!=='end'&&onward()");return E('host',"stage==='board'||stage==='end'")});await pass(2500);if(frames.player)await until(()=>E('player','!!stage'))}
// straight to the last song
async function toEnd(){const e=x=>E('host',x);await play('song');await reveal();e("played=[...new Set([...played,...deck().map(s=>s.k)])];save('played:'+room,played);upcoming=null;for(const s of deck())if(!rounds.some(r=>r.t===s.t))rounds.push({...rounds[0],q:rounds[0].q+rounds.length,t:s.t,n:rounds.length+1,d:s.pids});clearTimeout(autoT);countOn(0);drawHost();tell(0)")}
async function won(){await toEnd();await board();for(let i=0;i<60&&!E('host',"stage==='end'&&!showing&&!!($('shareB').offsetWidth||$('onB').offsetWidth&&0)");i++){E('host','showing&&nextPlace()');await pass(500)}await pass(900)}
const menu=(s,p)=>{if(s==='host'&&!$('host','host').hidden)E('host',"$('menu').open||$('menuB').click()");const b=[...W(s).document.querySelectorAll('[data-page="'+p+'"]')].find(x=>x.offsetWidth)||W(s).document.querySelector('[data-page="'+p+'"]');b.click()};
const land=async(k={})=>{seed('host',{...KNOWS,lang,...k});await open('host');await pass(300)};
const create=async(k={})=>{await land(k);$('host','begin').click();await pass(500)};
const beta=n=>async()=>{await create({hello:0,betaDone:0});await pass(300);E('host',n===2.5?'$("beta").close();tour(HERE)':`hello(${n})`);await pass(400)};
const bye=(n,me=1)=>async()=>{await create({betaDone:0,betaIn:12,betaMe:me});E('host',`byeRoom=true;isHost=true;byeOpen();byeStep(${n})`);if(!$('host','bye').open)$('host','bye').showModal();await pass(300)};
const rate=(k)=>async()=>{await host();await guest();await play();E('player',`ratedGame={room:'x',role:'guest',ask:[0,1]};rating='';rateStep('A',tr('Hvernig var leikurinn?','How was the game?'));rateAt=0;$('rate').open||$('rate').showModal()`);if(k===0)return pass(200);
  await pass(700);if(k<4){W('player').document.querySelectorAll('[data-rate]')[k-1].click();return pass(300)}E('player',`rateLink('${k===4?'link':k===5?'free':'thanks'}','sent',${k===4})`);await pass(300)};
const ask=s=>async()=>{const e=x=>E('host',x);await host();await play();enter(3,0,1);await pass(400);if(s==='card')$('host','askB').click();await pass(300)};

/* ---- every screen: [name, who sees it, how to get there] ---- */
const H='host',P='player';
const SCENES=[['Start',[['land','Start screen',H,()=>land()],['landback','Start screen, with a game to go back to',H,async()=>{await host();await open(H);await pass(300)}],['landplayer','Start screen, for a player who left',P,async()=>{await host();await guest();const r=room();seed(P,{in:{r,b:BEGIN[lang],z:clock.at}});await open(P);await pass(300)}],['pin','A pin that does not work',H,async()=>{await land();$(H,'code').value='123456';$(H,'codeForm').requestSubmit();await until(()=>!$(H,'codeMsg').hidden&&!$(H,'codeGo').disabled);await pass(200)}],
  ['how','How it works',H,async()=>{await land();menu(H,'how');await pass(200)}],['ideas','Game ideas',H,async()=>{await land();menu(H,'ideas');await pass(200)}],['privacy','Privacy',H,async()=>{await land();menu(H,'privacy');await pass(200)}],['feedback','Feedback',H,async()=>{await land();menu(H,'feedback');await pass(200)}],['feedbackdone','Feedback, sent',H,async()=>{await land();menu(H,'feedback');E(H,"$('fbForm').hidden=true;$('fbDone').hidden=false");await pass(200)}]]],
['Beta welcome',[...[1,2,2.5,3,4,5,6].map((n,i)=>['beta'+i,'Card '+(i+1),H,beta(n)]),['betayes','Last card, after leaving a name',H,async()=>{await beta(6)();E(H,'betaIs="1"');E(H,'hello(7)');await pass(300)}],['betano','Last card, after No thanks',H,beta(7)]]],
['Create a game',[...[1,2,3].map(n=>['tour'+n,'Note '+n,H,async()=>{await create({tour:0,tourP:0});await until(()=>E(H,'tourN'));for(let i=1;i<n;i++)E(H,`tour(${i+1})`);await pass(400)}]),['create','Create a game',H,()=>create()],['noname','Without a name',H,async()=>{await create();$(H,'bname').value='';$(H,'startB').click();await pass(200)}],
  ...[['cat','Theme: a category'],['years','Theme: years'],['artist','Theme: an artist']].map(([k,n],i)=>['theme'+k,n,H,async()=>{await create();$(H,'themeK').querySelectorAll('button')[i+1].click();await pass(200)}]),['ai','AI picks songs',H,async()=>{await create();$(H,'bname').value=BEGIN[lang];$(H,'withAI').click();await pass(300)}],['ailist','AI picks songs, the list',H,async()=>{await create();$(H,'bname').value=BEGIN[lang];$(H,'withAI').click();await pass(200);$(H,'aiq').value='80s';$(H,'aiForm').requestSubmit();await until(()=>!$(H,'mixDone').hidden&&!$(H,'mixDone').disabled,25000);await pass(200)}]]],
['Before the first song',[['lobby0','Nobody is in yet',H,()=>host({who:0})],['invitenote','Note: get everyone in',H,async()=>{await host({who:0,knows:{tour:4}});await until(()=>E(H,'tourN'));await pass(300)}],['lobby','People are in',H,async()=>{await host();enter(3,0);await pass(500)}],['startnote','Note: start when everyone is in',H,async()=>{await host({knows:{tour:5}});await until(()=>E(H,'tourN'));await pass(300)}],['hostmenu','The menu',H,async()=>{await host();E(H,"$('menuB').click()");await pass(300)}],['people','People',H,async()=>{await host();$(H,'who').click();await pass(200)}],['remove','Take somebody out',H,async()=>{await host();$(H,'who').click();await pass(200);$(H,'crowd').querySelector('button').click();await pass(200)}],
  ['length','How long the game takes',H,async()=>{await host();$(H,$(H,'go').offsetWidth?'go':'show').click();await until(()=>$(H,'lenD').open);await pass(200)}],['shorter','A shorter game',H,async()=>{await host();$(H,$(H,'go').offsetWidth?'go':'show').click();await until(()=>$(H,'lenD').open);$(H,'lenLess').click();await pass(200)}],['hostexit','Exit and delete',H,async()=>{await host();E(H,"$('exit').click()");await pass(200)}]]],
['A player joins',[['welcome','Invitation',P,async()=>{await host();await guest({is:'welcome'})}],['name','Name',P,async()=>{await host();await guest({is:'name'})}],['photo','Photo',P,async()=>{await host();await guest({is:'photo'})}],['songs','Pick songs',P,async()=>{await host();await guest({is:'songs',songs:0});await pass(500)}],['category','Suggested songs',P,async()=>{await host();await guest({is:'songs',songs:0});await until(()=>$(P,'cats').querySelector('button'));$(P,'cats').querySelector('button').click();await until(()=>$(P,'sugL').children.length,12000);await pass(200)}],['songs1','One song to go',P,async()=>{await host();await guest({is:'songs',songs:1});await pass(400)}],['songs2','All songs picked',P,async()=>{await host();await guest({is:'songs'});await pass(400)}],['nosongs','Nothing found',P,async()=>{await host();await guest({is:'songs',songs:0});$(P,'q').value='zzz';E(P,'search()');await pass(900)}],
  ['in','In, waiting for the start',P,async()=>{await host();await guest();await pass(6500)}],['waitnote','Note: that is it for now',P,async()=>{await host();await guest({knows:{waited:0}});await until(()=>E(P,'tourN'));await pass(300)}],['invite','Show the QR',P,async()=>{await host();await guest();$(P,'gQr').click();await pass(200)}],['leave','Exit',P,async()=>{await host();await guest();$(P,'leave').click();await pass(200)}]]],
['The questions',Object.keys(KIND).flatMap((k,i)=>{const n=['Song name','Artist','Album','Year','Player','Decade'][i];return[['q-'+k,n+', on the phone',P,async()=>{await host();await guest();await play(k)}],['h-'+k,n+', for the host',H,async()=>{await host();await play(k)}]]})],
['During a song',[['first','Only the question',H,async()=>{await host();await play('song','first')}],['guessnote','Note: tap your answers',H,async()=>{await host();E(H,"save('tour',6)");await play();await until(()=>E(H,'tourN'));await pass(300)}],['sent','Answer sent',P,async()=>{await host();await guest();await play();W(P).document.querySelector('#guess .four button')?.click();await pass(700)}],['late','Time is up',P,async()=>{await host();await guest();await play();await pass(26200)}],['paused','The host paused',P,async()=>{await host();await guest();await play();$(H,'play').click();await pass(900)}],['back','The answer',H,async()=>{await host();await play();await reveal()}],['pback','The answer, on the phone',P,async()=>{await host();await guest();await play();await reveal()}],['turnnote','Note: who added that',H,async()=>{await host();E(H,"save('tour',6)");await play();await until(()=>E(H,'tourN'));await reveal();await until(()=>E(H,'tourN===TURN'));await pass(200)}],
  ['asks','Somebody wants in',H,ask()],['askcard','Let them in?',H,ask('card')],['asking','Waiting to be let in',P,async()=>{await host();await play();await guest({is:'songs'});$(P,'songsOk').click();await until(()=>E(P,"step==='ask'"));await pass(300)}],['refused','Not let in',P,async()=>{await host();await guest();E(P,'refused()');await pass(300)}],['removed','Taken out by the host',P,async()=>{await host();await guest();E(P,'kicked()');await pass(300)}],['deleted','The host deleted the game',P,async()=>{await host();await guest();E(P,'news({end:1})');await pass(300)}],['offline','No connection',P,async()=>{await host();await guest();E(P,"clients.forEach(c=>c.connected=false);status()");await until(()=>!$(P,'net').hidden);await pass(100)}]]],
['Points',[['board','Scores',H,async()=>{await host();await play();await reveal();await board()}],['pboard','Scores, on the phone',P,async()=>{await host();await guest();await play();await reveal();await board()}],['before','Before the winners',H,async()=>{await host();await toEnd();await board()}],['pbefore','Before the winners, on the phone',P,async()=>{await host();await guest();await toEnd();await board()}]]],
['The end',[['won','The winners',H,async()=>{await host();await won()}],['pwon','The winners, on the phone',P,async()=>{await host();await guest();await won()}],['card','Card to share',H,async()=>{await host();await won();E(H,'shareMine()');await until(()=>!$(H,'shareGo').disabled,12000);await pass(200)}],['pcard','Card to share, for a player',P,async()=>{await host();await guest();await won();E(P,'shareMine()');await until(()=>!$(P,'shareGo').disabled,12000);await pass(200)}],['round','A new round',H,async()=>{await host();await won();E(H,'nextGame()');await pass(700)}],
  ...['How was the game?','It was great','It was OK','Not for me','Play again?','Free access','Thanks'].map((n,i)=>['rate'+i,n,P,rate(i)])]],
['Beta questions after a game',[...Array.from({length:9},(_,i)=>['bye'+i,'Question '+(i+1),H,bye(i)]),['bye9','Tell a friend',H,bye(9)],['bye10','Thanks',H,bye(10)],['bye10no','Thanks, without a name',H,bye(10,0)]]]];
const ALL=SCENES.flatMap(([g,l])=>l.map(([id,name,seat,go])=>({id,name,seat,go,group:g})));

// brings the game to one screen and stops it there. What was on the way is dropped when another one is asked for
async function go(id,o){const s=ALL.find(x=>x.id===id),mine=++run;lang=o.lang;phone=o.phone;for(const k in frames){frames[k].remove();delete frames[k]}clock.q.clear();kept=new Map;lines=new Set;empty();clock.speed=o.speed||14;
  try{await s.go();if(mine!==run)throw new Old;await pass(150)}finally{if(mine===run)clock.speed=0}
  return frames[s.seat]}
return{rooms,SCENES,ALL,SONGS,go,E,frames,Old,clock,set words(v){words=v},get words(){return words},set saw(f){saw=f},set ready(f){ready=f},run(on){clock.speed=on?1:0}}})();
