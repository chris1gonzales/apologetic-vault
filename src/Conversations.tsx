import React,{useMemo,useState} from 'react';
import{conversations}from './conversationsAll';
import{ismLabels,type Conv,type Ism}from './conversationTypes';
import{Ref}from './bibleLink';
import{ScholarChips}from './Scholars';
import './conversations.css';
import './understandingText.css';

const KEY='veritas-conv-progress';
type Prog=Record<string,{score:number;max:number;outcome:'strong'|'repaired'|'closed'}>;
const load=():Prog=>{try{const v=localStorage.getItem(KEY);return v?JSON.parse(v):{}}catch{return{}}};
const save=(p:Prog)=>{try{localStorage.setItem(KEY,JSON.stringify(p))}catch{}};
// Deterministic shuffle so the strong reply is not always in the same slot.
function order(seed:string):number[]{let h=0;for(const ch of seed)h=(h*31+ch.charCodeAt(0))>>>0;const a=[0,1,2];for(let i=2;i>0;i--){h=(h*1103515245+12345)>>>0;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
type Kind='a'|'b'|'c';
type Step={turn:number;stage:'ask'|'fb'|'push'|'fixfb'|'done';kind?:Kind;log:('strong'|'repaired'|'weak')[];closed:boolean};
const pend=():{title:string;sc:boolean}|null=>{try{const v=sessionStorage.getItem('vr-sim');if(v)sessionStorage.removeItem('vr-sim');return v?JSON.parse(v):null}catch{return null}};
const lvl=['','Gentle','Moderate','Demanding'];

export default function Conversations({children,onStudy}:{children:React.ReactNode;onStudy:(id:string)=>void}){
  const[pd]=useState(pend);
  const found=pd&&!pd.sc?conversations.find(c=>(c as unknown as{title?:string}).title===pd.title):undefined;
  const[tab,setTab]=useState<'conv'|'quick'>(pd&&pd.sc?'quick':'conv');
  const[filter,setFilter]=useState<Ism|'all'>('all');
  const[cur,setCur]=useState<Conv|null>(found||null);
  const[step,setStep]=useState<Step>({turn:0,stage:'ask',log:[],closed:false});
  const[prog,setProg]=useState<Prog>(load);
  const isms=useMemo(()=>Array.from(new Set(conversations.map(c=>c.ism))),[]);
  const list=conversations.filter(c=>filter==='all'||c.ism===filter);
  const start=(c:Conv)=>{setCur(c);setStep({turn:0,stage:'ask',log:[],closed:false});window.scrollTo(0,0)};
  const finish=(c:Conv,log:Step['log'],closed:boolean)=>{
    const score=log.reduce((n,x)=>n+(x==='strong'?2:x==='repaired'?1:0),0);const max=c.turns.length*2;
    const outcome=closed?'closed':log.every(x=>x==='strong')&&log.length===c.turns.length?'strong':'repaired';
    const prev=prog[c.id];const p={...prog,[c.id]:!prev||score>=prev.score?{score,max,outcome:outcome as 'strong'|'repaired'|'closed'}:prev};setProg(p);save(p);
    setStep(s=>({...s,stage:'done',log,closed}))};
  const pick=(k:Kind)=>setStep(s=>({...s,stage:'fb',kind:k}));
  const next=()=>{if(!cur)return;
    if(step.stage==='fb'){
      if(step.kind==='a'){const log=[...step.log,'strong' as const];if(step.turn+1>=cur.turns.length)finish(cur,log,false);else setStep({turn:step.turn+1,stage:'ask',log,closed:false})}
      else setStep(s=>({...s,stage:'push'}))}
    else if(step.stage==='fixfb'){const log=[...step.log,'repaired' as const];if(step.turn+1>=cur.turns.length)finish(cur,log,false);else setStep({turn:step.turn+1,stage:'ask',log,closed:false})}};
  const repair=()=>setStep(s=>({...s,stage:'fixfb'}));
  const harder=()=>{if(!cur)return;finish(cur,[...step.log,'weak'],true)};

  const bar=<div className="cv-tabs" role="tablist"><button role="tab" aria-selected={tab==='conv'} className={tab==='conv'?'active':''} onClick={()=>setTab('conv')}>Conversations ({conversations.length})</button><button role="tab" aria-selected={tab==='quick'} className={tab==='quick'?'active':''} onClick={()=>setTab('quick')}>Quick scenarios</button></div>;
  if(tab==='quick')return <>{bar}{children}</>;

  if(!cur)return <>{bar}
    <p className="hint">Each conversation has several turns. Pick a reply, read the feedback, and see how the other person answers. Weak replies lead to a recovery step; pressing the same point harder ends the conversation. These are curated scripts, not AI-generated.</p>
    <div className="cv-chips">{(['all',...isms] as (Ism|'all')[]).map(i=><button key={i} className={filter===i?'active':''} onClick={()=>setFilter(i)}>{i==='all'?'All':ismLabels[i]}</button>)}</div>
    <div className="cv-list">{list.map(c=>{const p=prog[c.id];return <button key={c.id} className="cv-card" onClick={()=>start(c)}><span className="eyebrow">{ismLabels[c.ism].toUpperCase()} · {lvl[c.level].toUpperCase()}</span><strong>{c.title}</strong><small>{c.persona}</small>{p&&<em>Best: {p.score}/{p.max}{p.outcome==='closed'?' · ended early':''}</em>}</button>})}</div></>;

  const t=cur.turns[Math.min(step.turn,cur.turns.length-1)];
  const ord=order(cur.id+':'+step.turn);
  const opts=[{k:'a' as Kind,o:t.a},{k:'b' as Kind,o:t.b},{k:'c' as Kind,o:t.c}];
  const chosen=step.kind?(step.kind==='a'?t.a:step.kind==='b'?t.b:t.c):null;
  return <>{bar}
    <button className="back" onClick={()=>setCur(null)}>← All conversations</button>
    <div className="panel cv-panel">
      <span className="eyebrow">{ismLabels[cur.ism].toUpperCase()} · {cur.persona.toUpperCase()}</span>
      <h2>{cur.title}</h2>
      {step.stage!=='done'&&<div className="cv-progress">Turn {Math.min(step.turn+1,cur.turns.length)} of {cur.turns.length}</div>}
      {step.stage==='ask'&&step.turn===0&&<p className="cv-scene">{cur.opener}</p>}
      {step.stage!=='done'&&<div className="cv-bubble them"><span className="eyebrow">THEM</span><p>{t.say}</p></div>}
      {step.stage==='ask'&&<><h3>Choose your reply</h3>{ord.map((idx,n)=>{const x=opts[idx];return <button key={x.k} className="option" onClick={()=>pick(x.k)}><span>{String.fromCharCode(65+n)}</span>{x.o.t}</button>})}</>}
      {step.stage==='fb'&&chosen&&<><div className="cv-bubble you"><span className="eyebrow">YOU</span><p>{chosen.t}</p></div>
        <div className={'cv-fb '+(step.kind==='a'?'good':'bad')}><strong>{step.kind==='a'?'Strong reply':step.kind==='b'?'Weak but common':'Harmful reply'}</strong><p>{chosen.f}</p></div>
        {step.kind==='a'&&t.who&&<ScholarChips key={cur.id+step.turn} ids={t.who}/>}
        <button className="primary" onClick={next}>{step.kind==='a'?(step.turn+1>=cur.turns.length?'Finish':'Continue'):'See their response'}</button></>}
      {step.stage==='push'&&chosen&&'push' in chosen&&<><div className="cv-bubble you"><span className="eyebrow">YOU</span><p>{chosen.t}</p></div>
        <div className="cv-bubble them"><span className="eyebrow">THEM</span><p>{(chosen as {push:string}).push}</p></div>
        <h3>Recover or press on?</h3>
        <button className="option" onClick={repair}><span>1</span>{t.fix.t}</button>
        <button className="option" onClick={harder}><span>2</span>Press the same point harder.</button></>}
      {step.stage==='fixfb'&&<><div className="cv-bubble you"><span className="eyebrow">YOU</span><p>{t.fix.t}</p></div>
        <div className="cv-fb good"><strong>Good recovery</strong><p>{t.fix.f}</p></div>
        {t.who&&<ScholarChips key={cur.id+step.turn+'f'} ids={t.who}/>}
        <button className="primary" onClick={next}>{step.turn+1>=cur.turns.length?'Finish':'Continue'}</button></>}
      {step.stage==='done'&&<>
        <div className={'cv-fb '+(step.closed?'bad':'good')}><strong>{step.closed?'The conversation ended early':step.log.every(x=>x==='strong')?'Strong from start to finish':'You recovered and finished'}</strong><p>{step.closed?cur.ending.closed:step.log.every(x=>x==='strong')?cur.ending.strong:cur.ending.repaired}</p></div>
        <p className="cv-score">Score: {step.log.reduce((n,x)=>n+(x==='strong'?2:x==='repaired'?1:0),0)} of {cur.turns.length*2} · {step.log.map((x,i)=>'Turn '+(i+1)+': '+(x==='strong'?'strong':x==='repaired'?'repaired':'ended')).join(' · ')}</p>
        <h3>Debrief</h3><ul>{cur.debrief.map((d,i)=><li key={i}>{d}</li>)}</ul>
        <p className="hint">Scripture: {cur.scripture.map((r,i)=><span key={r}>{i>0&&'; '}<Ref r={r}/></span>)}</p>
        {(()=>{const ids=Array.from(new Set(cur.turns.flatMap(x=>x.who||[])));return ids.length?<><h3>Who’s who</h3><ScholarChips key={cur.id+'all'} ids={ids}/><p className="hint"><a href="#scholars">Open the full Who’s who page</a></p></>:null})()}
        <details className="cv-src"><summary>Sources and what was read ({cur.sources.length})</summary><ul className="ut-refs">{cur.sources.map(l=><li key={l.u}><span className={'ut-badge ut-'+l.b}>{l.b==='checked'?'Checked at source':l.b==='secondary'?'Secondary only':'Verify'}</span> <a href={l.u} target="_blank" rel="noopener noreferrer">{l.t} ↗</a></li>)}</ul></details>
        <div className="actions"><button className="primary" onClick={()=>start(cur)}>Try again</button><button className="secondary" onClick={()=>onStudy(cur.study)}>Read the study</button><button className="secondary" onClick={()=>setCur(null)}>All conversations</button></div></>}
    </div></>;
}
