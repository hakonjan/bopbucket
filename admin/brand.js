// The brand book: BRAND.md, with colors, tables and numbers filled in from where they live, so it is never older than the game.
// Text goes in as text, never as markup. The words between {{ }} are explained at the top of BRAND.md.
const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids.filter(k=>k!=null));return e};
const files={};
const read=name=>files[name]??=fetch('../'+name,{cache:'no-cache'}).then(a=>{if(!a.ok)throw Error(name+' '+a.status);return a.text()}).catch(e=>{delete files[name];throw e});

/* ---- a little markdown: headings, paragraphs, lists, tables, bold, code, links ---- */
function inline(text){const out=[];let at=0;
  for(const m of text.matchAll(/\*\*(.+?)\*\*|`(.+?)`|\[(.+?)\]\((.+?)\)/g)){out.push(text.slice(at,m.index));at=m.index+m[0].length;
    if(m[1])out.push(el('b',{},...inline(m[1])));else if(m[2])out.push(m[2]);
    else out.push(/^https:\/\//.test(m[4])?el('a',{href:m[4],textContent:m[3]}):m[3])}
  out.push(text.slice(at));return out.filter(x=>x!=='')}
const cells=l=>l.trim().replace(/^\||\|$/g,'').split('|').map(x=>x.trim());
function table(lines){const [head,,...rows]=lines.map(cells),named=head.some(Boolean);
  return el('table',{className:!named?'keys':/^allowed$/i.test(head[0])?'even':''},named?el('thead',{},el('tr',{},...head.map(c=>el('th',{scope:'col'},...inline(c))))):null,el('tbody',{},...rows.map(r=>el('tr',{},...r.map(c=>el('td',{},...inline(c)))))))}
// what stands under a heading, up to the next one of any size
function under(md,heading){const l=md.split('\n'),i=l.findIndex(x=>/^#+ /.test(x)&&x.replace(/^#+ /,'').trim()===heading);if(i<0)throw Error('No heading "'+heading+'"');
  const n=l.slice(i+1).findIndex(x=>/^#+ /.test(x));return l.slice(i+1,n<0?undefined:i+1+n)}

/* ---- the parts that are filled in ---- */
const ink=hex=>{const [r,g,b]=rgb(hex).map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b>.18?'#240819':'#fff3df'};
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
function palette(md){const top=md.split(/^---$/m)[1]||'',part=top.match(/^colors:\n((?: +.+\n)+)/m);if(!part)throw Error('No colors in DESIGN.md');
  return Object.fromEntries([...part[1].matchAll(/^ +([\w-]+): "(#[0-9a-f]{6})"/gim)].map(m=>[m[1],m[2]]))}
const swatch=(name,hex,use)=>el('div',{style:`background:${hex};color:${ink(hex)}`,className:name==='Cream'?'edge':''},el('b',{textContent:name}),use?el('span',{textContent:use}):null,el('span',{textContent:hex}),el('span',{textContent:'RGB '+rgb(hex).join(' ')}));
async function colors(){const md=await read('DESIGN.md'),c=palette(md),cards=under(md,'Secondary: the card colors').filter(l=>/^\| *card-/.test(l)).map(cells);
  if(!cards.length)throw Error('No card colors in DESIGN.md');const group=(t,...l)=>[el('h4',{textContent:t}),el('div',{className:'swatches'},...l)],first=s=>s[0].toUpperCase()+s.slice(1);
  return[...group('The room',swatch('Room',c.room,'Every background'),swatch('Lift',c.lift,'Quiet buttons'),swatch('Cream',c.cream,'Text, main button'),swatch('Soft',c.soft,'Less important text'),swatch('Ink',c.ink,'Text on color'),swatch('Panel',c.panel,'Boxes that ask something')),
    ...group('The cards',...cards.map(([key,hex,use])=>{const plain=hex.replace(/^#\w+ /,'');if(!c[key])throw Error('No color '+key);return swatch(first(plain),c[key],/^No question/.test(use)?'Waiting, scores, winners':use)}))]}
const type=()=>[el('div',{className:'type'},el('p',{className:'big',textContent:'Archivo'}),el('p',{className:'abc',textContent:'AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz ÁÐÉÍÓÚÝÞÆÖ 0123456789'})),
  el('p',{textContent:'One font for everything, free from Google Fonts. Headings are weight 850 and width 118%, set tight. Text is weight 500, buttons 700. In a tool without variable fonts, use Archivo Expanded ExtraBold for headings and plain Archivo for the rest.'})];
const logo=()=>[el('div',{className:'marks'},el('div',{textContent:'Bopp Party'}),el('div',{},el('img',{src:'../icon.svg',alt:'The icon: a round purple record'})))];
function pictures(list){const l=list.split(' ; ').map(x=>x.split('|').map(y=>y.trim()));
  return[el('div',{className:'shots'+(l.length>1?' many':l[0][0].startsWith('../')?' ad':' one')},...l.map(([src,cap])=>el('figure',{},el('img',{src:'../design/brand-book/'+src+(src.startsWith('../')?'.png':'.jpg'),alt:cap}),el('figcaption',{textContent:cap}))))]}

/* ---- the document ---- */
let deps=null,withUs=true;
const asked=()=>{try{return localStorage.brandAsk||''}catch{return''}};
function askBox(){const t=asked().trim(),box=el('div',{className:'asked',id:'asked',hidden:!t},el('h3',{textContent:'What we need help with'}),el('p',{textContent:t}));return[box]}
function numbersPart(){const n=deps.numbers();if(!n)throw Error('The numbers are not loaded');const f=x=>x.toLocaleString('en'),r=n.ratings,all=r.loved+r.ok+r.no;
  return[table(['||','|-|-|',`| Games played | ${f(n.games)} |`,`| Players in them | ${f(n.players)} |`,`| Songs played | ${f(n.songs)} |`,`| Visits to the site | ${f(n.visits)} |`,...(all?[`| "How was the game?" | ${r.loved} of ${all} loved it, ${r.ok} said it was OK, ${r.no} said not for me |`]:[])]),
    el('p',{textContent:`Counted from 26 December 2026 to ${today()}, without tests. Players are counted per game, so someone who plays twice counts twice.`})]}
const today=()=>new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
async function fill(what){const [name,...rest]=what.split(':'),arg=rest.join(':').trim();
  if(name==='colors')return colors();if(name==='type')return type();if(name==='logo')return logo();if(name==='pictures')return pictures(arg);if(name==='ask')return askBox();
  if(name==='numbers')return withUs?numbersPart():[];
  if(name==='business')return withUs?blocks((await deps.settings()).brand_business||(()=>{throw Error('No business text in the database')})()):[];
  const [file,heading,words]=arg.split(' > ').map(x=>x.trim()),part=under(await read(file),heading);
  if(name==='table'){const i=part.findIndex(l=>l.startsWith('|'));if(i<0)throw Error('No table under '+heading);const n=part.slice(i).findIndex(l=>!l.startsWith('|'));return[table(part.slice(i,n<0?undefined:i+n))]}
  if(name==='text'){const all=part.join('\n'),i=all.indexOf('**'+words+'**');if(i<0)throw Error('No text '+words);return[all.slice(i+words.length+4).split(/\*\*|\n\n/)[0].trim()]}
  throw Error('Unknown part '+name)}
export async function blocks(md){const l=md.replace(/<!--[\s\S]*?-->/g,'').split('\n'),out=[];
  for(let i=0;i<l.length;i++){const x=l[i],run=re=>{const s=[];while(i<l.length&&re.test(l[i]))s.push(l[i++]);i--;return s};
    if(!x.trim())continue;let m;
    if(m=x.match(/^(#+) (.+)/)){const h=el('h'+m[1].length,{textContent:m[2]});out.push(h)}
    else if(x.startsWith('|'))out.push(table(run(/^\|/)));
    else if(/^(- |\d+\. )/.test(x)){const n=/^\d/.test(x),items=[];for(const t of run(n?/^\d+\. /:/^- /)){const s=t.replace(/^(- |\d+\. )/,''),p=s.match(/^(.*)\{\{(.+)\}\}$/);items.push(el('li',{},...inline(p?p[1]:s),...(p?await fill(p[2]):[])))}out.push(el(n?'ol':'ul',{},...items))}
    else if(m=x.match(/^\{\{(.+)\}\}$/))out.push(...await fill(m[1]));
    else out.push(el('p',{},...inline(run(/^[^#|{\s-]/).join(' '))))}
  return out}
const RECORD='<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="93" fill="#240819"/><g fill="none" stroke="#4a1f3d"><circle cx="100" cy="100" r="82"/><circle cx="100" cy="100" r="74"/><circle cx="100" cy="100" r="66"/><circle cx="100" cy="100" r="58"/><circle cx="100" cy="100" r="50"/></g><path d="M100 100L44 26A93 93 0 0 1 74 11zM100 100l56 74a93 93 0 0 1-30 15z" fill="#fff" opacity=".09"/><circle cx="100" cy="100" r="34" fill="#fff3df"/><path d="M100 72a28 28 0 0 1 28 28" fill="none" stroke="#240819" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="100" r="5" fill="#240819"/></svg>';
async function make(){
  const md=await read('BRAND.md'),body=await blocks(md.replace(/^# .+\n/,'')),c=palette(await read('DESIGN.md')),tag=md.match(/^\| Tagline \| (.+?) \|$/m);if(!tag)throw Error('No tagline in BRAND.md');
  const card=el('div',{className:'gamecard',style:'--card:'+c['card-player']},el('b',{textContent:'Guess who added it'}));card.insertAdjacentHTML('beforeend',RECORD);card.append(el('p',{textContent:'Tap the card to reveal'}));
  const pages=[el('section',{className:'front'},el('div',{},el('h1',{textContent:'Bopp Party'}),el('p',{className:'tag',textContent:tag[1]})),card,el('p',{className:'what'},'Brand book',el('span',{textContent:today()+(withUs?'. Confidential':'')})))];
  for(const b of body){if(b.tagName==='H2')pages.push(el('section'));pages.at(-1).append(b)}
  return pages}

/* ---- the page in the admin ---- */
let run=0,title='';
async function draw(){const mine=++run,paper=document.getElementById('paper'),msg=document.getElementById('bookmsg'),go=document.getElementById('booksave');go.disabled=true;msg.hidden=false;msg.textContent='Putting it together';
  try{await deps.ready();const pages=await make();if(mine!==run)return;paper.replaceChildren(...pages);
    const bad=(await Promise.all([...paper.querySelectorAll('img')].map(i=>i.decode().then(()=>0,()=>i.alt)))).filter(Boolean);if(mine!==run)return;if(bad.length)throw Error('These pictures are missing: '+bad.join(', '));
    msg.hidden=true;go.disabled=false}
  catch(e){if(mine!==run)return;console.error(e);paper.replaceChildren();msg.replaceChildren('The brand book could not be put together. '+(e?.message||'')+' ',el('button',{type:'button',className:'bare',textContent:'Try again',onclick:draw}))}}
export function open(d){deps=d;if(document.getElementById('book'))return;
  if(!document.getElementById('bookcss'))document.head.append(el('link',{id:'bookcss',rel:'stylesheet',href:'brand.css'}));
  title=document.title;const day=new Date();document.title='Bopp Party brand book '+[day.getFullYear(),day.getMonth()+1,day.getDate()].map(x=>String(x).padStart(2,'0')).join('-'); // becomes the name of the PDF
  const ask=el('textarea',{id:'bookask',value:asked(),maxLength:1500,rows:3,placeholder:'The goal, the budget, the deadline'});
  ask.oninput=()=>{try{localStorage.brandAsk=ask.value}catch{}const a=document.getElementById('asked');if(a){a.hidden=!ask.value.trim();a.lastChild.textContent=ask.value.trim()}};
  const seg=el('div',{className:'seg'});seg.setAttribute('role','group');seg.setAttribute('aria-labelledby','bookus');
  const choose=v=>{withUs=v;[...seg.children].forEach((b,i)=>b.setAttribute('aria-pressed',!i===v))};
  seg.append(...[[true,'Include'],[false,'Leave out']].map(([v,t])=>el('button',{type:'button',textContent:t,onclick(){if(v===withUs)return;choose(v);draw()}})));withUs=true;choose(true);
  document.body.append(el('div',{id:'book'},el('div',{className:'bar'},el('h1',{textContent:'Brand book',tabIndex:-1}),
    el('label',{},'What do you need help with?',ask),el('div',{className:'pickrow'},el('b',{id:'bookus',textContent:'Numbers, money and open questions'}),seg),
    el('div',{className:'row'},el('button',{type:'button',className:'hot',id:'booksave',textContent:'Save as PDF',disabled:true,onclick:()=>print()}),el('button',{type:'button',textContent:'Back',onclick:d.back})),
    el('p',{className:'msg',id:'bookmsg'})),el('article',{id:'paper'})));document.getElementById('bookmsg').setAttribute('role','status');
  document.body.classList.add('book');scrollTo(0,0);document.querySelector('#book h1').focus();draw()}
export function close(){run++;const b=document.getElementById('book');if(!b)return;b.remove();document.body.classList.remove('book');document.title=title}
