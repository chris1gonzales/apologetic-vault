import {useState} from 'react';
import {useUrlTab} from './urlState';
import {contradictions} from './tqContradictions';
import {ps,accessLabel,statusLabel} from './primarySources';
// Hand-written topic list. Each topic names real pages (menu ids), contradiction card ids and primary-source ids.
type Topic={id:string;title:string;desc:string;area:string;pages:[string,string][];cards?:string[];sources?:string[]};
const ALLCARDS=contradictions.map(c=>c.id);
export const topics:Topic[]=[
{id:'egypt',title:'Egypt, Pharaoh and the Exodus',desc:'The title “Pharaoh”, Rameses and Pithom, and what Egyptology says.',area:'Torah & Qur’anic accounts · Sources',pages:[['torahQuran','Torah & Qur’anic accounts']],cards:['kingprice','rameses'],sources:['hoffie97','hoffjets','hrp1','hrp2','shaw','bierbrier','wood07','schipper15','iajoseph','arm767','torahpharaoh','wilkinson05']},
{id:'ntvariants',title:'Textual variants in the New Testament',desc:'Mark 16, John 8, 1 John 5:7, and how readings are weighed.',area:'Manuscripts and text',pages:[['ntMethod','NT textual criticism method'],['criticism','Textual Criticism'],['textualCriticism','Inerrancy & the Bible’s text'],['understandingText','Understanding the text']]},
{id:'qurantext',title:'The Qur’an’s text and its manuscripts',desc:'Codices, the Sana’a and Birmingham leaves, and variant readings.',area:'Islam · Manuscripts',pages:[['manuscriptCriticism','OT & Qur’an manuscripts'],['muhammadQuran','Muhammad & origins'],['quran','Qur’anic research']],sources:['bukh4986','bukh4987','bukh3810','birm','cc','deroche14','sinai1','sinai2','melchert','sb2010','sg2012','whelan','jeffery','sanaa','samarkand','samarkandArb','samarkandIA','dotr']},
{id:'muslimbible',title:'Muslim arguments about the Bible',desc:'Claims of corruption, answered from the text and the manuscripts.',area:'Islam and the Qur’an',pages:[['torahQuran','Torah & Qur’anic accounts'],['manuscriptCriticism','OT & Qur’an manuscripts'],['christologyIslam','Deity of Christ']],cards:ALLCARDS},
{id:'hadith',title:'Hadith and the life of the Prophet',desc:'Bukhari in full, searchable, with the reports that bear on Scripture.',area:'Islam and the Qur’an',pages:[['hadith','Hadith'],['shiaSunni','Sunni & Shia']],sources:['sunnah','bukh4986','bukh4987','bukh3810']},
{id:'trinity',title:'The Trinity and the deity of Christ',desc:'Q 4:171, the Nicene terms, and Jesus’ “I am” sayings.',area:'Islam · Gospels and Christ',pages:[['christologyIslam','Deity of Christ'],['trinity4171','Qur’an 4:171'],['iAm','Jesus’ “I am” sayings'],['jw','Jehovah’s Witnesses']],sources:['jwjohn11']},
{id:'synoptic',title:'The Synoptic Problem and Q',desc:'Markan priority, the Farrer view, and the Q 11:49 passage.',area:'Manuscripts and text',pages:[['synopticQ','Synoptic Problem & Q']]},
{id:'sonofman',title:'The Son of Man',desc:'Daniel 7, the sayings, and the scholarly views.',area:'Gospels and Christ',pages:[['sonOfMan','Son of Man']]},
{id:'presup',title:'Presuppositional method and TAG',desc:'The transcendental argument and worked conversations.',area:'Apologetics and method',pages:[['apologeticsFramework','Standards & method'],['logicArgumentation','Logic & TAG'],['simulator','Apologetics Simulator']],sources:['dof','wcb','wpf']},
{id:'worldviews',title:'Atheism, naturalism and other worldviews',desc:'Studies and branching conversations for each.',area:'Apologetics and method',pages:[['apologetics','Christian Apologetics'],['simulator','Apologetics Simulator'],['worldviews','Comparative worldviews']],sources:['humex','wcb','wpf','fs98']},
{id:'otherteach',title:'Rome, the Latter-day Saints and Jehovah’s Witnesses',desc:'Each claim set beside Scripture and the 1689 Confession.',area:'Other teachings',pages:[['catholic','Roman Catholicism'],['lds','Latter-day Saints'],['jw','Jehovah’s Witnesses'],['wordFaith','Word of Faith & NAR']],sources:['trent','ccc','vat1','nicaea2','denzclerus','denzarchive','cyprianunity','irenaeus332','augretract','kfd','ldsprem','ldsbapdead','ldsapost','jwmichael','jwjohn11','jwspirit','jwbody','jwblood','jwdisf']},
{id:'rapture',title:'The rapture and the last things',desc:'Pre-, mid-, post-tribulation and the Puritan view.',area:'Theology and history',pages:[['rapture','Timing of the rapture'],['confessions','Creeds & Confessions']]}];
type Go=(g:{page:string;title:string;tab?:string;key?:string;hd?:string})=>void;
const badge:Record<string,string>={checked:'Checked',secondary:'Secondary',verify:'Verify'};
const acc:Record<string,string>={open:'free',paywall:'paywall',library:'library'};
const FAVKEY='vr-fav-topics';
const loadFav=():string[]=>{try{const v=JSON.parse(localStorage.getItem(FAVKEY)||'[]');return Array.isArray(v)?v.filter((x:unknown)=>typeof x==='string'&&topics.some(t=>t.id===x)):[]}catch{return[]}};
export default function BrowseTopics({nav,go}:{nav:(p:any)=>void;go:Go}){
const [sel,setSel]=useUrlTab<string>('list',['list',...topics.map(t=>t.id)]);
const [fav,setFav]=useState<string[]>(loadFav);
const [view,setView]=useState<'fav'|'all'>(()=>loadFav().length?'fav':'all');
const toggleFav=(id:string)=>setFav(v=>{const n=v.includes(id)?v.filter(x=>x!==id):[...v,id];try{localStorage.setItem(FAVKEY,JSON.stringify(n))}catch{}return n});
const star=(id:string,title:string)=><button className={'bt-star'+(fav.includes(id)?' on':'')} aria-pressed={fav.includes(id)} aria-label={(fav.includes(id)?'Remove from favorites: ':'Add to favorites: ')+title} title={fav.includes(id)?'Remove from favorites':'Add to favorites'} onClick={()=>toggleFav(id)}>{fav.includes(id)?'★':'☆'}</button>;
const t=topics.find(x=>x.id===sel);
if(!t){const shown=view==='fav'?topics.filter(x=>fav.includes(x.id)):topics;
return <section className="vl-module bt"><div className="page-head"><span className="eyebrow">START</span><h1>Browse by topic</h1><p>Find everything the app holds on one subject, across every page. Star the topics you use most to keep them at hand.</p></div>
<div className="bt-toggle" role="tablist" aria-label="Topics to show"><button role="tab" aria-selected={view==='fav'} className={view==='fav'?'on':''} onClick={()=>setView('fav')}>★ My favorites ({fav.length})</button><button role="tab" aria-selected={view==='all'} className={view==='all'?'on':''} onClick={()=>setView('all')}>All topics ({topics.length})</button></div>
{view==='fav'&&!shown.length&&<div className="bt-empty"><p>No favorites yet. Open All topics and tap the ☆ on any topic to add it here.</p><button className="bt-row" onClick={()=>setView('all')}><strong>Show all topics</strong></button></div>}
{view==='fav'&&shown.length>0&&<p className="hint">Showing your {shown.length} favorite{shown.length>1?'s':''}. Switch to All topics to add or remove stars.</p>}
<div className="bt-list">{shown.map(x=><div key={x.id} className="bt-item"><button className="bt-card" onClick={()=>{setSel(x.id);window.scrollTo(0,0)}}><strong>{x.title}</strong><span className="bt-desc">{x.desc}</span><span className="bt-area">{x.area}</span></button>{star(x.id,x.title)}</div>)}</div></section>}
const cards=(t.cards||[]).map(id=>contradictions.find(c=>c.id===id)).filter((c):c is NonNullable<typeof c>=>!!c);
const srcs=(t.sources||[]).map(id=>ps(id)).filter((s):s is NonNullable<typeof s>=>!!s);
const read=srcs.filter(s=>s.status==='checked').length;
return <section className="vl-module bt"><button className="bt-back" onClick={()=>{setSel('list');window.scrollTo(0,0)}}>‹ Browse by topic</button>
<div className="page-head"><span className="eyebrow">TOPIC</span><h1>{t.title} {star(t.id,t.title)}</h1><p>{t.desc} The Bible is the standard; the sources show how the evidence is read.</p>
<p className="bt-counts">{cards.length?<span className="vl-pill">{cards.length} card{cards.length>1?'s':''}</span>:null} {srcs.length?<span className="vl-pill">{srcs.length} sources</span>:null} {srcs.length?<span className="vl-pill">{read} read at the source</span>:null}</p></div>
<h2>Pages on this topic</h2><div className="bt-rows">{t.pages.map(([p,l])=><button key={p+l} className="bt-row" onClick={()=>nav(p)}><strong>{l}</strong><span className="bt-desc">Open this page</span></button>)}</div>
{cards.length>0&&<><h2>Contradiction cards</h2><div className="bt-rows">{cards.map(c=><button key={c.id} className="bt-row" onClick={()=>go({page:'torahQuran',title:c.title,tab:'accounts',key:c.acct,hd:c.title})}><strong>{c.title}</strong><span className="bt-desc">{c.type} · {c.strength}</span></button>)}</div></>}
{srcs.length>0&&<><h2>Sources</h2><p className="hint">Badges show what was actually read. Checked means read at the source; Secondary means a summary or abstract; Verify means not yet read.</p><div className="bt-rows">{srcs.map(s=>{const inner=<><strong>{s.title}</strong><span className="bt-desc">{s.kind} · {acc[s.access]}</span><span className={'bt-badge bt-'+s.status} title={statusLabel[s.status]+' · '+accessLabel[s.access]}>{badge[s.status]}</span></>;return !s.url||s.url==='#'?<div key={s.id} className="bt-row bt-static">{inner}</div>:<a key={s.id} className="bt-row" href={s.url} target="_blank" rel="noopener noreferrer">{inner}</a>})}</div><p className="hint">Print and library sources have no link. Links open in your browser and need a connection.</p></>}
</section>}
