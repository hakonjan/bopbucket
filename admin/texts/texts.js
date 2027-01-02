{
/* The owner changes the game's texts here and sees them in place. What is changed waits on this device (drafts) until Publish, which writes it to the table texts. The game reads that table when it opens.
A text is known by what it says in index.html, in its own language: TEXTS in index.html says more. {1}, {2} are the parts the game fills in, like a name or a number */
let me=null;try{me=JSON.parse(localStorage.bopifyAdmin||'null')}catch{}if(!me)location.replace('../');
const $=i=>document.getElementById(i),el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k.filter(x=>x!=null));return e},S=localStorage;
const API=window.API||{url:'https://lzhgqbssjtissjnkwteq.supabase.co',key:'sb_publishable_eIMUpQOoh6NR80C7MY5Ceg__-4-7baY'},LANG={is:'Icelandic',en:'English'};
const own=(o,k)=>Object.hasOwn(o,k),letters=t=>/\p{L}/u.test(t),get=(k,d)=>{try{return JSON.parse(S.getItem(k))??d}catch{return d}};
// Apple's own words have to stay as they are
const fixed=t=>/courtesy of iTunes/.test(t);
let noteT;const note=(t,ms=6000)=>{clearTimeout(noteT);$('note').textContent=t;$('note').hidden=!t;if(t)noteT=setTimeout(()=>note(''),ms)};

/* ---- the database ---- */
const keepMe=v=>{me=v&&{at:v.access_token,rt:v.refresh_token,until:Date.now()+(v.expires_in-60)*1000};me?S.bopifyAdmin=JSON.stringify(me):S.removeItem('bopifyAdmin')};
// a refresh token works once, so the lock has the same name as in the admin
const renew=()=>{const run=async()=>{const now=get('bopifyAdmin',null);if(now&&now.until>Date.now()){me=now;return}
  const a=await fetch(API.url+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:API.key,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:(now||me).rt})});if(!a.ok)throw{code:a.status<500?'login':'down'};keepMe(await a.json())};return navigator.locks?navigator.locks.request('bopifyAdmin',run):run()};
const readLive=async()=>{const a=await fetch(API.url+'/rest/v1/texts?select=lang,was,text&apikey='+API.key,{cache:'no-store'});if(!a.ok)throw{code:a.status};const o={is:{},en:{}};for(const x of await a.json())if(x.text!==x.was)o[x.lang][x.was]=x.text;return o};
async function write(rows,again){if(me.until<Date.now())await renew();
  const a=await fetch(API.url+'/rest/v1/texts?on_conflict=lang,was',{method:'POST',headers:{apikey:API.key,Authorization:'Bearer '+me.at,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates'},body:JSON.stringify(rows)});
  if(a.status===401&&!again){me.until=0;S.bopifyAdmin=JSON.stringify(me);return write(rows,true)}if(!a.ok)throw{code:a.status}}

/* ---- what is live, what is changed ---- */
let live={is:{},en:{}},drafts=get('textDrafts',{is:{},en:{}});const words={is:{},en:{}};World.words=words;
const liveText=(l,k)=>own(live[l],k)?live[l][k]:k,now=(l,k)=>own(drafts[l],k)?drafts[l][k]:liveText(l,k);
const changes=()=>['is','en'].flatMap(l=>Object.keys(drafts[l]).map(k=>[l,k]));
// the game reads the same object, so a change is there the next time the game says it
function use(l,k){const t=now(l,k);if(t===k)delete words[l][k];else words[l][k]=t}
function change(l,k,t){if(t===liveText(l,k))delete drafts[l][k];else drafts[l][k]=t;S.setItem('textDrafts',JSON.stringify(drafts));use(l,k);count();scan(true)}
const count=()=>{const n=changes().length;$('publish').disabled=!n||publishing;$('publish').textContent=publishing?'Publishing':n?`Publish (${n})`:'Publish';$('tab').lastElementChild.textContent=n?`Changed (${n})`:'Changed'};
let publishing=false;
$('publish').onclick=async()=>{close();const l=changes(),rows=l.map(([lang,was])=>({lang,was,text:drafts[lang][was],updated:new Date().toISOString()}));publishing=true;count();
  try{await write(rows);for(const r of rows){if(r.text===r.was)delete live[r.lang][r.was];else live[r.lang][r.was]=r.text;if(drafts[r.lang][r.was]===r.text)delete drafts[r.lang][r.was]}S.setItem('textDrafts',JSON.stringify(drafts));note('It is live. A game that is already open gets it when the page is opened again.')}
  catch(e){note(e?.code==='login'||e?.code===401||e?.code===403?'You are signed out. Sign in to the admin in another tab, then press Publish again. Your changes are kept.':'That did not work. Your changes are kept, so try again in a minute.',12000)}
  publishing=false;count();scan(true)};

/* ---- which text is which ----
Every text the game says comes by here first, with its name in both languages and what was filled in. The same words on the screen are then that text */
let pairs={is:new Map,en:new Map},catalog=[],listed=new Set,where={};const said={host:new Map,player:new Map};
World.saw=(seat,out,is,en,e)=>{if(typeof out!=='string'||!letters(out)||fixed(out))return;const l=e?'en':'is',key=x=>x==null?null:x.s??x,vals=x=>(x?.v||[]).map(v=>String(v??''));let a=key(is),b=key(en);if(!letters((a??b??'').replace(/\{\d\}/g,'')))return;
  if(b===null){if(e){b=a;a=pairs.en.get(b)??null}else b=pairs.is.get(a)??null}
  // names and songs go the same way, but are not texts of the game
  if((a===null||b===null)&&!listed.has(a??b))return;
  said[seat].set(out,{l,is:a,en:b,vals:{is:vals(is),en:vals(en)},n:out.length})};
const filled=(rec,l,seat,deep=0)=>now(l,rec[l]).replace(/\{(\d)\}/g,(_,i)=>{const v=rec.vals[l][i-1]??'…',r=deep<3&&seat&&said[seat].get(v);return r&&r.l===l?filled(r,l,seat,deep+1):v});
const edge=(t,i)=>i<0||i>=t.length||!/[\p{L}\p{N}]/u.test(t[i]);
// a line on the screen is one text, or several put together, maybe with a name between them
function pieces(seat,t){const m=said[seat];if(m.has(t))return[m.get(t)];const hits=[];for(const[out,rec]of m){if(out.length>t.length)continue;for(let i=t.indexOf(out);i>=0;i=t.indexOf(out,i+1))if((edge(out,0)||edge(t,i-1))&&(edge(out,out.length-1)||edge(t,i+out.length)))hits.push([i,out,rec])}
  hits.sort((a,b)=>b[1].length-a[1].length);const took=[];for(const h of hits)if(took.every(x=>h[0]>=x[0]+x[1].length||h[0]+h[1].length<=x[0]))took.push(h);took.sort((a,b)=>a[0]-b[0]);
  const out=[];let at=0;for(const[i,s,rec]of took){if(i>at)out.push(t.slice(at,i));out.push(rec);at=i+s.length}if(at<t.length)out.push(t.slice(at));return out}
const known=new WeakMap,ATTR=['placeholder','aria-label','alt'];
// puts the changed words in place of what is there, and remembers what it is made of
function put(node,key,read,store,seat){let o=known.get(node);if(!o)known.set(node,o={});const t=read();let k=o[key];if(!k||k.t!==t)k=o[key]={t,l:letters(t)?pieces(seat,t):[t]};if(k.l.every(x=>typeof x==='string'))return null;
  const want=k.l.map(x=>typeof x==='string'?x:filled(x,x.l,seat)).join('');if(want!==t){store(want);k.t=want}return k}
let seat='host',win=null,spots=[],quiet=[],scanT=0,watch=null;
function scan(soon){clearTimeout(scanT);if(soon)return look();scanT=setTimeout(look,30)}
function look(){if(!win||!win.__e)return;const d=win.document,top=[...d.querySelectorAll('dialog[open]')].at(-1),tour=d.getElementById('tour');spots=[];quiet=[];
  const shown=e=>(!top||top.contains(e)||tour?.contains(e)||d.getElementById('net')?.contains(e))&&!e.closest('.off,[inert]')&&e.checkVisibility({opacityProperty:true,visibilityProperty:true});
  const w=d.createTreeWalker(d.body,5,n=>n.nodeType===1&&(/^(SCRIPT|STYLE|TEMPLATE)$/.test(n.tagName)||n.id==='wall')?2:1);
  // the question on the card is one text on two lines, cut the same way as in the game
  const ask=[...d.querySelectorAll('#ask>span')],q=ask.length===2?said[seat].get(ask[0].textContent+' '+ask[1].textContent):null;if(ask.length===2){const o=known.get(ask[0]),rec=o?.rec&&o.t===ask.map(x=>x.textContent).join(' ')?o.rec:q;
    if(rec){const t=filled(rec,rec.l,seat),c=(t.match(/^(\S+ \S+) (.+)/)||[0,t,'']).slice(1);c.forEach((x,i)=>{if(ask[i].textContent!==x)ask[i].textContent=x});known.set(ask[0],{rec,t:c.join(' ')});if(shown(ask[0]))spots.push({rec,at:()=>ask.map(x=>x.getBoundingClientRect()),e:ask[0]})}}
  for(let n;n=w.nextNode();){if(n.nodeType===3){if(!n.data.trim()||ask.length===2&&ask.includes(n.parentElement))continue;const k=put(n,'t',()=>n.data,v=>n.data=v,seat);if(!k||!shown(n.parentElement))continue;let at=0;for(const x of k.l){const len=(typeof x==='string'?x:filled(x,x.l,seat)).length;if(typeof x!=='string'){const r=d.createRange();r.setStart(n,Math.min(at,n.data.length));r.setEnd(n,Math.min(at+len,n.data.length));if(r.getBoundingClientRect().width)spots.push({rec:x,at:()=>[...r.getClientRects()],e:n.parentElement})}at+=len}}
    else for(const a of ATTR)if(n.hasAttribute(a)){const k=put(n,a,()=>n.getAttribute(a),v=>n.setAttribute(a,v),seat);if(k&&shown(n))for(const x of k.l)if(typeof x!=='string')(a==='placeholder'&&!n.value?spots:quiet).push({rec:x,at:()=>[n.getBoundingClientRect()],e:n})}}
  // a picture to share is drawn, so its words are known from the drawing
  const pic=d.getElementById('shareI');if(pic&&shown(pic)&&win.drawn)for(const t of win.drawn)for(const[out,rec]of said[seat])if(out===t||t.length>5&&out.includes(t)||out.length>5&&t.includes(out))spots.push({rec,at:()=>[pic.getBoundingClientRect()],e:pic,pic:true});
  marks();if(!typing())list();for(const s of spots)if(s.rec.is&&!own(where,s.rec.is))where[s.rec.is]=at}
const same=(a,b)=>a&&b&&a.is===b.is&&a.en===b.en,isNew=r=>['is','en'].some(l=>r[l]!=null&&own(drafts[l],r[l]));

/* ---- the outlines ---- */
const layer=el('div',{id:'marks'});$('rooms').append(World.rooms,layer);let hover=null,sel=null,zoom=1;
function marks(){layer.replaceChildren();if(using)return;const box=(s,c)=>{for(const r of s.at())if(r.width>1)layer.append(Object.assign(el('i',{className:c}),{style:`left:${r.left-3}px;top:${r.top-2}px;width:${r.width+6}px;height:${r.height+4}px`}))};
  for(const s of spots)if(isNew(s.rec)&&!s.pic)box(s,'new');if(hover&&!same(hover.rec,sel?.rec))box(hover,'hover');if(sel?.spot)box(sel.spot,'sel')}
function hit(x,y){let best=null,size=1/0;for(const s of spots)for(const r of s.at())if(x>=r.left-4&&x<=r.right+4&&y>=r.top-4&&y<=r.bottom+4&&r.width*r.height<size){best=s;size=r.width*r.height}return best}
const BLOCK=['pointerdown','pointerup','mousedown','mouseup','click','dblclick','touchstart','touchend','submit','keydown','keyup','contextmenu'];
World.ready=(s,w)=>{if(s!==seat)return;win=w;const d=w.document;
  d.head.append(Object.assign(d.createElement('style'),{textContent:'html[data-edit] *{cursor:text!important}html[data-edit] :disabled{pointer-events:none}'}));d.documentElement.toggleAttribute('data-edit',!using);
  for(const e of BLOCK)w.addEventListener(e,ev=>{if(using||World.clock.speed)return;if(!ev.isTrusted)return;ev.stopImmediatePropagation();if(!/^touch/.test(e))ev.preventDefault();
    if(e==='click'){const h=hit(ev.clientX,ev.clientY);h?h.pic?note('The words in this picture are in the list on this page.'):edit(h.rec,h):close()}if(e==='keydown'&&ev.key==='Escape')close()},{capture:true,passive:false});
  w.addEventListener('pointermove',ev=>{if(using||ev.pointerType==='touch')return;const h=hit(ev.clientX,ev.clientY);if(h!==hover){hover=h;marks()}},true);d.addEventListener('pointerleave',()=>{hover=null;marks()});
  w.addEventListener('scroll',()=>{marks();place()},true);watch=new MutationObserver(()=>scan());watch.observe(d.body,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['class','hidden','open','data-step','data-view',...ATTR]});scan()};

/* ---- the box where a text is changed ---- */
// an empty character on both sides of a filled-in part, or the cursor can't stand beside it
const Z='\u200b',trim=t=>t.replace(/\u200b/g,'').replace(/\u00a0/g,' ').replace(/\s+/g,' ');
function field(rec,l){const key=rec[l],[lead]=/^\s*/.exec(key),[tail]=/\s*$/.exec(key),f=el('div',{className:'f',contentEditable:'true',spellcheck:false,lang:l,id:'f-'+l});f.setAttribute('role','textbox');f.setAttribute('aria-labelledby','l-'+l);
  const chip=i=>{const v=el('span',{className:'v',contentEditable:'false',textContent:rec.vals[l][i-1]||'…',title:'The game fills this in'});v.dataset.i=i;return v},want=[...new Set(key.match(/\{\d\}/g)||[])];
  const draw=()=>{f.replaceChildren(...now(l,key).trim().split(/(\{\d\})/).filter(Boolean).flatMap(x=>/^\{\d\}$/.test(x)?[Z,chip(x[1]),Z]:[x]))};draw();
  const read=()=>{let t='';const go=n=>{for(const c of n.childNodes)c.nodeType===3?t+=c.data:c.dataset?.i?t+='{'+c.dataset.i+'}':c.tagName==='BR'?t+=' ':go(c)};go(f);t=trim(t).trim();return t?lead+t+tail:''};
  const miss=el('p',{className:'soft',hidden:true}),was=el('p',{className:'soft'});miss.setAttribute('role','status');
  const tell=()=>{const t=now(l,key),gone=want.filter(x=>!t.includes(x));miss.hidden=!t||!gone.length;if(gone.length)miss.replaceChildren('The part the game fills in is gone: ',...gone.map(x=>chip(x[1])),el('button',{type:'button',className:'bare',textContent:'Put it back',onclick(){f.append(' ',...gone.flatMap(x=>[Z,chip(x[1]),Z]));save()}}));was.hidden=!own(drafts[l],key);was.textContent='Live now: '+(filled({...rec},l,null)&&liveText(l,key).replace(/\{(\d)\}/g,(_,i)=>rec.vals[l][i-1]||'…')).trim()};
  const save=()=>{if(!trim(f.textContent))f.replaceChildren();change(l,key,read());tell();acts()};f.oninput=save;
  f.onpaste=e=>{e.preventDefault();document.execCommand('insertText',false,trim(e.clipboardData.getData('text/plain')))};f.ondrop=e=>e.preventDefault();
  f.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();close()}};tell();
  return{f,redo(){draw();tell()},box:el('div',{},el('span',{className:'l',id:'l-'+l,textContent:LANG[l]}),f,was,miss)}}
let fields=[],acts=()=>{},back=null,anchor=null;
function edit(rec,spot,from){const l=[lang,lang==='is'?'en':'is'].filter(l=>rec[l]!=null&&!fixed(rec[l]));if(!l.length)return;sel={rec,spot};back=from||null;anchor=from||null;
  fields=l.map(x=>field(rec,x));const undo=el('button',{type:'button',className:'bare',textContent:'Undo',onclick(){for(const x of l)change(x,rec[x],liveText(x,rec[x]));fields.forEach(f=>f.redo());acts()}}),first=el('button',{type:'button',className:'bare',textContent:'Back to the original',onclick(){for(const x of l)change(x,rec[x],rec[x]);fields.forEach(f=>f.redo());acts()}});
  acts=()=>{undo.hidden=!isNew(rec);first.hidden=!l.some(x=>own(live[x],rec[x])&&now(x,rec[x])!==rec[x])};acts();
  $('ed').replaceChildren(...fields.map(f=>f.box),el('div',{className:'acts'},undo,first,el('button',{className:'hot',textContent:'Done'})));$('ed').hidden=false;marks();place();list();
  const f=fields[0].f;f.focus({preventScroll:true});const r=document.createRange();r.selectNodeContents(f);r.collapse(false);getSelection().removeAllRanges();getSelection().addRange(r)}
function close(){if($('ed').hidden)return;$('ed').hidden=true;sel=null;fields=[];marks();list();if(back?.isConnected)back.focus()}
$('ed').onsubmit=e=>{e.preventDefault();close()};$('ed').onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();close()}};
addEventListener('pointerdown',e=>{if(!$('ed').hidden&&!$('ed').contains(e.target)&&!$('list').contains(e.target))close()});
// under the text, or above it, or beside it: never on top of it
function place(){const b=$('ed');if(b.hidden||innerWidth<=760)return;const v=$('view').getBoundingClientRect(),q=anchor?.isConnected&&!sel?.spot?anchor.getBoundingClientRect():sel?.spot&&(l=>l.length&&{left:v.left+Math.min(...l.map(r=>r.left))*zoom,right:v.left+Math.max(...l.map(r=>r.right))*zoom,top:v.top+Math.max(0,Math.min(...l.map(r=>r.top)))*zoom,bottom:v.top+Math.min(v.height/zoom,Math.max(...l.map(r=>r.bottom)))*zoom})(sel.spot.at());if(!q)return;
  const w=b.offsetWidth,h=b.offsetHeight,g=14,m=12,X=x=>Math.max(m,Math.min(x,innerWidth-w-m)),Y=y=>Math.max(m,Math.min(y,innerHeight-h-m));
  const[x,y]=!sel.spot?[q.left-w-g,q.top]:q.bottom+g+h+m<=innerHeight?[q.left,q.bottom+g]:q.top-g-h>=m?[q.left,q.top-g-h]:q.right+g+w+m<=innerWidth?[q.right+g,q.top]:[q.left-g-w,q.top];b.style.left=X(x)+'px';b.style.top=Y(y)+'px'}
visualViewport?.addEventListener('resize',()=>$('ed').style.setProperty('--kb',Math.max(0,innerHeight-visualViewport.height-visualViewport.offsetTop)+'px'));
new ResizeObserver(place).observe($('ed'));

/* ---- the list beside the screen ---- */
const typing=()=>!!$('find').value.trim()&&!$('ed').hidden;let tab='';
const nice=(rec,l)=>rec[l]==null?null:now(l,rec[l]).trim().split(/(\{\d\})/).filter(Boolean).map(x=>/^\{\d\}$/.test(x)?el('span',{className:'v',textContent:rec.vals?.[l]?.[x[1]-1]||'…'}):x);
const row=(rec,run)=>{const l=rec[lang]!=null?lang:lang==='is'?'en':'is',o=l==='is'?'en':'is',t=nice(rec,l),b=el('button',{className:'row'},isNew(rec)?el('i',{className:'dot',title:'Changed'}):null,...(t.length?t:['(nothing)']),rec[o]!=null&&nice(rec,o).length?el('small',{},...nice(rec,o)):null);if(same(rec,sel?.rec))b.setAttribute('aria-current','true');b.onclick=()=>run(b);return el('li',{},b)};
const once=l=>{const had=new Set;return l.filter(s=>{const k=s.rec.is+'|'+s.rec.en;return!had.has(k)&&had.add(k)})};
const openSpot=s=>b=>{if(!s.pic&&s.e.isConnected){const r=s.at()[0],h=win.innerHeight;if(r&&(r.top<0||r.bottom>h))s.e.scrollIntoView({block:'center'})}edit(s.rec,s.pic?null:s,b)};
function list(){const q=$('find').value.trim().toLowerCase(),L=$('list'),at=L.scrollTop;$('tab').hidden=!!q;let out=[];
  if(q){const l=catalog.filter(r=>['is','en'].some(x=>r[x]!=null&&now(x,r[x]).replace(/\{\d\}/g,'…').toLowerCase().includes(q)));out=[l.length?el('ul',{},...l.slice(0,60).map(r=>row(r,b=>find(r,b)))):el('p',{className:'soft',textContent:'No text in the game says that.'})];if(l.length>60)out.push(el('p',{className:'soft',textContent:`${l.length-60} more. Write a longer piece of it.`}))}
  else if(tab==='2')out=[el('p',{className:'soft',textContent:'These show now and then, like a message when something goes wrong or a line between songs. They are on none of the screens here.'}),el('ul',{},...catalog.filter(r=>r.is==null||!own(where,r.is)).map(r=>row(r,b=>edit({vals:{is:[],en:[]},...r},null,b))))];
  else if(tab){const c=changes(),recOf=(l,k)=>catalog.find(r=>r[l]===k)||{[l]:k},line=(l,k,a,b,name,run,btn)=>el('li',{},el('button',{className:'row',onclick(e){find(recOf(l,k),e.currentTarget)}},a||'(nothing)',el('small',{className:'was',textContent:b}),el('small',{textContent:LANG[l]})),el('div',{className:'acts'},el('button',{className:'bare',textContent:btn,onclick:run,ariaLabel:btn+': '+name}))),plain=t=>t.replace(/\{\d\}/g,'…').trim();
    const l2=['is','en'].flatMap(l=>Object.keys(live[l]).filter(k=>!own(drafts[l],k)).map(k=>[l,k]));
    if(c.length)out.push(el('h3',{textContent:'Not published yet'}),el('ul',{},...c.map(([l,k])=>line(l,k,plain(now(l,k)),plain(liveText(l,k)),plain(k),()=>{change(l,k,liveText(l,k));list()},'Undo'))));
    if(l2.length)out.push(el('h3',{textContent:'Live'}),el('ul',{},...l2.map(([l,k])=>line(l,k,plain(live[l][k]),plain(k),plain(k),()=>{change(l,k,k);list()},'Back to the original'))));if(!out.length)out=[el('p',{className:'soft',textContent:'Nothing is changed yet. Click a text on the screen to change it.'})]}
  else{const a=once(spots),b=once(quiet).filter(s=>!a.some(x=>same(x.rec,s.rec)));if(a.length)out.push(el('ul',{},...a.map(s=>row(s.rec,openSpot(s)))));if(b.length)out.push(el('h3',{textContent:'Read aloud to people who can\'t see the screen'}),el('ul',{},...b.map(s=>row(s.rec,openSpot(s)))))}
  const i=[...L.querySelectorAll('button')].indexOf(document.activeElement);L.replaceChildren(...out);L.scrollTop=at;if(i>=0)L.querySelectorAll('button')[i]?.focus({preventScroll:true})}
// goes to the screen where a text is, if there is one
async function find(rec,b){const on=()=>once(spots).find(s=>s.rec.is===rec.is&&rec.is!=null||s.rec.en===rec.en&&rec.en!=null);let s=on();if(!s&&rec.is!=null&&own(where,rec.is)&&where[rec.is]!==at){await go(where[rec.is]);s=on()}if(s)return openSpot(s)(b);edit({vals:{is:[],en:[]},...rec},null,b.isConnected?b:$('find'))}
$('find').oninput=()=>{close();list()};

/* ---- getting around ---- */
let lang=S.getItem('textLang')==='en'?'en':'is',phone=S.getItem('textPhone')==='1',using=false,at='';const press=(id,v)=>{for(const b of $(id).children)b.setAttribute('aria-pressed',String(b.value===v))};
function fit(){const f=World.frames[seat],s=$('stage').getBoundingClientRect(),w=f?parseInt(f.style.width):1280,h=f?parseInt(f.style.height):720;zoom=Math.min(1,s.width/w,s.height/h);$('view').style.width=w*zoom+'px';$('view').style.height=h*zoom+'px';$('rooms').style.transform=`scale(${zoom})`;marks();place()}
addEventListener('resize',fit);new ResizeObserver(fit).observe($('stage'));
async function go(id){const s=World.ALL.find(x=>x.id===id)||World.ALL[0];close();at=s.id;seat=s.seat;win=null;watch?.disconnect();spots=quiet=[];hover=null;said.host.clear();said.player.clear();if(using)use1(false);history.replaceState(null,'','#'+s.id);
  $('name').textContent=s.name;$('pick').value=s.id;for(const b of $('nav').querySelectorAll('button')){const on=b.value===s.id;on?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');if(on){b.closest('details').open=true;b.scrollIntoView({block:'nearest'})}}
  $('dev').hidden=s.seat!=='host';$('veil').hidden=false;$('retry').hidden=true;$('veil').firstChild.textContent='Opening '+s.name;list();
  try{const go=World.go(s.id,{lang,phone});fit();const f=await go;for(const x of Object.values(World.frames))x.classList.toggle('now',x===f);win=f.contentWindow;fit();look();$('veil').hidden=true}
  catch(e){if(e instanceof World.Old)return;console.error(s.id,e);$('veil').firstChild.textContent='This screen did not open.';$('retry').hidden=false}}
$('retry').onclick=()=>go(at);const step=d=>go(World.ALL[(World.ALL.findIndex(x=>x.id===at)+d+World.ALL.length)%World.ALL.length].id);$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
function use1(on){using=on;press('mode',on?'1':'');World.run(on);if(win){win.document.documentElement.toggleAttribute('data-edit',!on);if(!on)win.document.activeElement?.blur()}hover=null;marks()}
$('mode').onclick=e=>{const b=e.target.closest('button');if(b){close();use1(!!b.value);scan()}};
$('lang').onclick=e=>{const b=e.target.closest('button');if(!b||b.value===lang)return;lang=b.value;S.setItem('textLang',lang);press('lang',lang);go(at)};
$('dev').onclick=e=>{const b=e.target.closest('button');if(!b||!!b.value===phone)return;phone=!!b.value;S.setItem('textPhone',phone?'1':'0');press('dev',b.value);go(at)};
$('tab').onclick=e=>{const b=e.target.closest('button');if(!b)return;tab=b.value;press('tab',tab);$('list').scrollTop=0;list()};
const ARROW='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
for(const[g,l]of World.SCENES){const s=el('summary',{textContent:g});s.insertAdjacentHTML('beforeend',ARROW);$('nav').append(el('details',{},s,...l.map(([id,n])=>el('button',{value:id,textContent:n,onclick(){go(id)}}))));$('pick').append(el('optgroup',{label:g},...l.map(([id,n])=>el('option',{value:id,textContent:n}))))}
$('pick').onchange=()=>go($('pick').value);addEventListener('hashchange',()=>go(location.hash.slice(1)));

/* ---- every text in the game, read from the page itself: what stands in tr(), in PAGE, and in the long pages ---- */
function readAll(src){const doc=new DOMParser().parseFromString(src,'text/html'),code=doc.getElementById('game').textContent,all=new Map,add=(is,en)=>{if(is!=null&&letters(is)&&!fixed(is)&&!(all.has(is)&&en==null))all.set(is,en??null)};
  const page=JSON.parse(/const PAGE=(\{.*?\});\n/s.exec(code)[1]),leaves=n=>{const w=document.createTreeWalker(n,4),l=[];for(let t;t=w.nextNode();)if(letters(t.data)&&!/^(SCRIPT|STYLE)$/.test(t.parentNode.tagName))l.push(t.data);return l};
  for(const t of doc.querySelectorAll('template[data-en]')){const a=leaves(t.previousElementSibling),b=leaves(t.content).filter(x=>x!=='English'),c=a.filter(x=>x!=='English');c.forEach((x,i)=>{if(c.length===b.length){add(x,b[i]);pairs.is.set(x,b[i]);pairs.en.set(b[i],x)}else add(x)});if(c.length!==b.length)for(const x of b)all.set('\u0000'+x,x);t.remove()}
  for(const[k,v]of Object.entries(page))add(k,v);
  // the words between the brackets of tr(): every 'text' or TX`text` that is not inside a \${}
  const texts=i=>{const out=[[]];let d=0;for(;i<code.length;i++){const c=code[i];if(c==="'"||c==='"'){let s='';for(i++;code[i]!==c;i++){if(code[i]==='\\'){i++;s+=code[i]==='u'?String.fromCharCode(parseInt(code.slice(i+1,i+=5),16)):code[i]==='n'?'\n':code[i];if(code[i-4]==='u'&&/^u[0-9a-f]{4}$/i.test(code.slice(i-4,i+1)))continue}else s+=code[i]}if(!d)out.at(-1).push(s)}
      else if(c==='`'){let s='',n=0;for(i++;code[i]!=='`';i++){if(code[i]==='$'&&code[i+1]==='{'){s+='{'+ ++n+'}';let k=1;for(i+=2;k;i++){const x=code[i];if(x==="'"||x==='"'){for(i++;code[i]!==x;i++)if(code[i]==='\\')i++}else if(x==='{')k++;else if(x==='}')k--}i--}else s+=code[i]}if(!d)out.at(-1).push(s)}
      else if('([{'.includes(c))d++;else if(')]}'.includes(c)){if(!d)return out;d--}else if(c===','&&!d)out.push([])}return out};
  for(const m of code.matchAll(/(?<![\w$.])tr\(/g)){const[a,b]=texts(m.index+3);if(!b)continue;for(let i=0;i<Math.max(a.length,b.length);i++)add(a[Math.min(i,a.length-1)],b[Math.min(i,b.length-1)])}
  return[...all].map(([is,en])=>is[0]==='\u0000'?{is:null,en}:{is,en})}
window.Texts={get spots(){return spots},get seen(){return[...spots,...quiet].map(s=>s.rec)},get catalog(){return catalog},get where(){return where},go,get at(){return at}};

press('lang',lang);press('dev',phone?'1':'');press('mode','');press('tab','');count();
(async()=>{const[src,l,w]=await Promise.all([fetch('../../index.html',{cache:'no-store'}).then(r=>r.text()),readLive().catch(()=>null),fetch('where.json').then(r=>r.ok?r.json():{}).catch(()=>({}))]);if(!l)note('What is live could not be read. Open this page again before you change anything.',20000);else live=l;
  for(const x of['is','en'])for(const k of new Set([...Object.keys(live[x]),...Object.keys(drafts[x])])){if(own(drafts[x],k)&&drafts[x][k]===liveText(x,k))delete drafts[x][k];use(x,k)}
  catalog=readAll(src);listed=new Set(catalog.flatMap(r=>[r.is,r.en]));for(const[id,l]of Object.entries(w))for(const k of l)where[k]??=id;count();go(location.hash.slice(1)||'land')})();
}
