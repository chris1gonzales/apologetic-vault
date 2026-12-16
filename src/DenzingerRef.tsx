import {useMemo,useState} from 'react';
import {Search} from 'lucide-react';
import {RefsText} from './bibleLink';
import {dz,dzAreas} from './denzingerData';
import './otherTeachings.css';
export default function DenzingerRef({nav}:{nav:(p:any)=>void}){
const [area,setArea]=useState('All');const [q,setQ]=useState('');
const words=q.toLowerCase().split(/\s+/).filter(Boolean);
const shown=useMemo(()=>dz.filter(d=>(area==='All'||d.area===area)&&words.every(w=>(d.topic+' '+d.defined+' '+d.scripture+' '+d.response+' '+d.den+' '+d.where+' '+(d.latin||'')).toLowerCase().includes(w))),[area,q]);
return <div className="ot"><div className="page-head"><span className="eyebrow">OTHER TEACHINGS · ROMAN CATHOLICISM</span><h1>Catholic dogma (Denzinger)</h1>
<p>What Rome has defined, set out from Denzinger’s <em>Sources of Catholic Dogma</em> by its numbers, each followed by Scripture first and the 1689 as support. Everything here was read in the supplied Denzinger before it was written.</p>
<p className="ot-count">{dz.length} entries · {dz.filter(d=>d.latinRead).length} also checked against the Latin <em>Enchiridion Symbolorum</em></p>
<p className="hint"><button type="button" onClick={()=>nav('catholic')}>← Roman Catholicism (comparison table)</button></p></div>
<div className="panel"><h3>How to read this page</h3><p>The summaries are paraphrases, not the text. Denzinger numbers let you check any entry in your own copy. Short Latin phrases are from the Latin edition. Entries marked “Latin checked” were compared with the Latin page. The English edition is a copyrighted translation, so the app gives numbers and paraphrase only.</p>
<p><strong>Not read for this page:</strong> Trent Sessions 7, 14 and 23 (sacraments in general, penance, orders), the Lateran IV, <em>Unam Sanctam</em> and Florence texts, the Syllabus of Errors, and later documents. The Latin edition is an unsearchable scan, so only the pages listed as checked were read in Latin.</p></div>
<div className="searchbar ot-bar"><Search size={18}/><input name="search-1" autoComplete="off" type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search Denzinger entries…" aria-label="Search Denzinger entries"/></div>
<div className="ot-chips"><button className={area==='All'?'active':''} onClick={()=>setArea('All')}>All <span>{dz.length}</span></button>{dzAreas.map(a=><button key={a} className={area===a?'active':''} onClick={()=>setArea(a)}>{a} <span>{dz.filter(d=>d.area===a).length}</span></button>)}</div>
<p className="hint">{shown.length} of {dz.length} entries</p>
<div className="ot-list">{shown.length===0&&<p className="empty">No entries match “{q}”{area!=='All'?<> in {area}</>:null}. <button type="button" className="text-btn" onClick={()=>{setQ('');setArea('All')}}>Clear search</button></p>}
{shown.map((d,i)=><details className="ot-card" key={d.id} open={i===0&&!q&&area==='All'}><summary><span className="ot-title"><strong>{d.topic}</strong><small>Denzinger {d.den} · {d.where}</small></span><span className="ot-badge ot-checked">{d.latinRead?'Checked · Latin checked':'Checked at source'}</span></summary>
<div className="ot-body"><h3>What was defined</h3><p>{d.defined}</p>
{d.latin&&<><h3>Latin (original)</h3><p lang="la"><em>{d.latin}</em></p>{d.note&&<p className="hint">{d.note}</p>}</>}
{!d.latin&&d.note&&<p className="hint">{d.note}</p>}
<h3>Scripture</h3><p><RefsText t={d.scripture}/></p>
<h3>Response (Scripture first)</h3><p>{d.response}</p>
<h3>Supporting confession</h3><p>{d.confession}</p></div></details>)}</div></div>}
