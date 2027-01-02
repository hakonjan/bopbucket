// The launch plan. Its text is private and lives in the database (settings, key plan), in the same small markdown as the brand book.
// "## Phase 1: Name (Now)" is a phase, and "(Now)" lights it up. {{numbers}} on a line of its own is where the live numbers go. Other headings are plain sections.
import {blocks} from './brand.js';
const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids.filter(k=>k!=null));return e};
const many=(n,w)=>`${n} ${w}${n===1?'':'s'}`,one=n=>n.toLocaleString('en',{maximumFractionDigits:1});

function numbers(n){if(!n)return el('p',{className:'msg',textContent:'The numbers could not be loaded just now.'});
  const row=(name,all,others)=>el('tr',{},el('th',{scope:'row',textContent:name}),el('td',{textContent:all}),el('td',{textContent:others}));
  return el('div',{className:'live'},el('table',{},el('thead',{},el('tr',{},el('th',{scope:'col',textContent:'So far'}),el('th',{scope:'col',textContent:'All games'}),el('th',{scope:'col',textContent:'Without you'}))),
      el('tbody',{},row('Completed Buckets',one(n.all.done),one(n.others.done)),row('Players per game',n.all.games?one(n.all.players):'–',n.others.games?one(n.others.players):'–'),
        el('tr',{},el('th',{scope:'row',textContent:'Repeat hosts'}),el('td',{colSpan:2,className:'no',textContent:'Can\'t be counted yet'})))),
    el('p',{className:'soft',textContent:`From ${many(n.all.games,'real game')}. Completed means every song was played. The game doesn't know if a host has hosted before.`}),
    n.waiting?el('p',{className:'soft',textContent:`${many(n.waiting,'game')} ${n.waiting===1?'is':'are'} waiting for you to say who hosted.`}):null)}

async function section(part,live){const [first,...rest]=part.split('\n'),m=first.match(/^Phase (\d+): (.+?)( \(Now\))?$/),now=!!m?.[3],body=[];
  const [before,...after]=rest.join('\n').split('{{numbers}}');body.push(...await blocks(before));if(after.length)body.push(live,...await blocks(after.join('')));
  return el('section',{className:(m?'phase':'')+(now?' now':'')},el('div',{className:'top'},el('h2',{textContent:m?`${m[1]}. ${m[2]}`:first}),now?el('b',{className:'tag',textContent:'On now'}):null),...body)}

let run=0,deps=null,title='';
async function draw(){const mine=++run,msg=document.getElementById('planmsg'),out=document.getElementById('plantext');msg.hidden=false;msg.textContent='Loading the plan';
  try{const [set]=await Promise.all([deps.settings(),deps.ready().catch(()=>{})]);if(!set.plan)throw Error('There is no plan in the database.');
    const live=numbers(deps.numbers()),parts=await Promise.all(set.plan.split(/^## /m).slice(1).map(p=>section(p.trim(),live)));if(mine!==run)return;out.replaceChildren(...parts);msg.hidden=true}
  catch(e){if(mine!==run)return;console.error(e);out.replaceChildren();msg.replaceChildren('The plan could not be loaded. ',el('button',{type:'button',className:'bare',textContent:'Try again',onclick:draw}))}}
export function open(d){deps=d;if(document.getElementById('planpage'))return;
  if(!document.getElementById('plancss'))document.head.append(el('link',{id:'plancss',rel:'stylesheet',href:'plan.css'}));
  title=document.title;document.title='Bopp Party launch plan';
  const msg=el('p',{className:'msg',id:'planmsg'});msg.setAttribute('role','status');
  document.body.append(el('div',{id:'planpage'},el('div',{className:'bar'},el('h1',{textContent:'Launch plan',tabIndex:-1}),el('button',{type:'button',textContent:'Back',onclick:d.back})),msg,el('div',{id:'plantext'})));
  document.body.classList.add('plan');scrollTo(0,0);document.querySelector('#planpage h1').focus();draw()}
export function close(){run++;const p=document.getElementById('planpage');if(!p)return;p.remove();document.body.classList.remove('plan');document.title=title}
