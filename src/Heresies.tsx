import {useEffect,useMemo,useState} from 'react';
import {takeKey} from './searchHint';
import {Search} from 'lucide-react';
import {RefsText} from './bibleLink';
import {heresies,hAreas,covered} from './heresiesData';
import './otherTeachings.css';
export default function Heresies({nav}:{nav:(p:any)=>void}){
const [openId]=useState(()=>takeKey('heresies'));
useEffect(()=>{if(!openId)return;const t=[100,500].map(ms=>setTimeout(()=>document.getElementById('h-'+openId)?.scrollIntoView({block:'start',behavior:'smooth'}),ms));return()=>t.forEach(clearTimeout)},[openId]);
const [kind,setKind]=useState<'All'|'heresy'|'error'>('All');const [era,setEra]=useState<'All'|'Historical'|'Current'>('All');const [area,setArea]=useState('All');const [q,setQ]=useState('');
const words=q.toLowerCase().split(/\s+/).filter(Boolean);
const shown=useMemo(()=>heresies.filter(h=>(kind==='All'||(kind==='error')===!!h.kind)&&(era==='All'||h.era===era)&&(area==='All'||h.area===area)&&words.every(w=>(h.name+' '+h.teaching+' '+h.who+' '+h.scripture+' '+h.answer+' '+h.opponents).toLowerCase().includes(w))),[kind,era,area,q]);
return <div className="ot"><div className="page-head"><span className="eyebrow">THEOLOGY AND HISTORY · HERESIES AND DOCTRINAL ERRORS</span><h1>Heresies and doctrinal errors</h1>
<p>What each error taught, who held it, the Scripture that answers it, the 1689 as a summary, and who opposed it. Scripture leads; the Confession follows.</p>
<p className="ot-count">{heresies.length} entries here · {covered.length} more are covered on other pages and linked below</p></div>
<div className="panel"><h3>How to read this page</h3><p><strong>Heresies</strong> are teachings that deny a central truth of the faith, such as who God or Christ is, or the way of salvation. <strong>Doctrinal errors</strong> depart from Scripture and the 1689 but were never condemned by a council, and some are disputed even among Reformed believers. The label on each card says which it is.</p><p>This page holds only the errors not already treated elsewhere in the app. The ones that are (Arius, Nestorius, Pelagius, Rome, the Latter-day Saints, the Jehovah’s Witnesses, Word of Faith, Islam, Hinduism and others) are listed under “Covered on other pages” and link to their own page, so nothing is written twice.</p>
<p>A badge of <strong>Checked</strong> means the description of the error rests on a text read for the app (Berkhof, Calvin, Hodge and Warfield). <strong>Verify</strong> means the description is from general knowledge and the books named were not read here. The Scripture and the 1689 lines are given in every entry either way. Calling a view a heresy here means it departs from Scripture as the 1689 summarises it; the app does not judge any person’s standing.</p></div>
<div className="searchbar ot-bar"><Search size={18}/><input name="search-heresy" autoComplete="off" type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search heresies…" aria-label="Search heresies"/></div>
<div className="ot-chips">{([['All','All entries'],['heresy','Heresies'],['error','Doctrinal errors']] as const).map(([k,l])=><button key={k} className={kind===k?'active':''} onClick={()=>setKind(k)}>{l} <span>{k==='All'?heresies.length:heresies.filter(h=>(k==='error')===!!h.kind).length}</span></button>)}</div>
<div className="ot-chips">{(['All','Historical','Current'] as const).map(e=><button key={e} className={era===e?'active':''} onClick={()=>setEra(e)}>{e==='All'?'All eras':e}</button>)}</div>
<div className="ot-chips"><button className={area==='All'?'active':''} onClick={()=>setArea('All')}>All topics</button>{hAreas.map(a=><button key={a} className={area===a?'active':''} onClick={()=>setArea(a)}>{a} <span>{heresies.filter(h=>h.area===a).length}</span></button>)}</div>
<p className="hint">{shown.length} of {heresies.length} entries</p>
<div className="ot-list">{shown.length===0&&<p className="empty">No entries match. <button type="button" className="text-btn" onClick={()=>{setQ('');setKind('All');setEra('All');setArea('All')}}>Clear filters</button></p>}
{shown.map((h,i)=><details className="ot-card" id={'h-'+h.id} key={h.id} open={openId?h.id===openId:i===0&&!q&&era==='All'&&area==='All'}><summary><span className="ot-title"><strong>{h.name}</strong><small>{h.kind?'Doctrinal error · ':'Heresy · '}{h.era} · {h.area} · {h.when}</small></span><span className={'ot-badge '+(h.badge==='checked'?'ot-checked':'ot-verify')}>{h.badge==='checked'?'Checked':'Verify'}</span></summary>
<div className="ot-body"><h3>What it taught</h3><p>{h.teaching}</p><h3>Who held it</h3><p>{h.who}</p>
<h3>Scripture</h3><p><RefsText t={h.scripture}/></p><h3>The answer from Scripture</h3><p>{h.answer}</p>
<h3>Supporting confession</h3><p>{h.confession}</p><h3>Opponents</h3><p>{h.opponents}</p><h3>How it was settled</h3><p>{h.settled}</p><p className="hint">{h.read}</p></div></details>)}</div>
<div className="panel"><h3>Covered on other pages</h3><div className="ot-list">{covered.map(c=><div key={c.name} style={{display:'flex',justifyContent:'space-between',gap:10,padding:'6px 0',flexWrap:'wrap'}}><span><strong>{c.name}</strong><br/><small>{c.note}</small></span><button type="button" className="text-btn" onClick={()=>nav(c.page)}>{c.label} →</button></div>)}</div></div></div>}
