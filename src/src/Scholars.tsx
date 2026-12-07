import{useState}from 'react';
import{scholars,type Scholar}from './scholars';
import './conversations.css';
const label=(b:Scholar['badge'])=>b==='checked'?'Checked at source':b==='secondary'?'Secondary only':'Verify';
export function ScholarCard({s}:{s:Scholar}){
  return <div className="sch-card"><strong>{s.name}</strong> <small>{s.dates} · {s.tradition}</small>
    <p>{s.role}</p><p><b>Holds:</b> {s.holds}</p>
    <p><span className={'ut-badge ut-'+s.badge}>{label(s.badge)}</span> {s.read}</p></div>;
}
export function ScholarChips({ids}:{ids:string[]}){
  const[open,setOpen]=useState<string|null>(null);
  const list=ids.map(i=>scholars[i]).filter(Boolean);
  if(!list.length)return null;
  return <div className="sch-chips"><div className="sch-row"><span className="hint">Who says this:</span>{list.map(s=><button type="button" key={s.id} className={'sch-chip'+(open===s.id?' active':'')} aria-expanded={open===s.id} onClick={()=>setOpen(open===s.id?null:s.id)}>{s.name}</button>)}</div>
    {open&&scholars[open]&&<ScholarCard s={scholars[open]}/>}</div>;
}
export default function Scholars(){
  return <div className="panel"><span className="eyebrow">WHO’S WHO</span><h1>Scholars cited in the drills</h1>
    <p className="hint">Each card says who the person is, what the app attributes to them, and what was actually read. Nothing here is quoted; views are paraphrased. “Verify” means named as the source of a view but not read here.</p>
    {Object.values(scholars).map(s=><ScholarCard key={s.id} s={s}/>)}</div>;
}
