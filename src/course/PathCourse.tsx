// Learning path (v3.102): a self-contained section of the Study course. Reads Veritas content by id only.
import{useMemo,useState}from'react';
import{stages,type PStage}from'./stages';
import{checks}from'./checks';
import{S}from'../conversationSources';
import{conversations}from'../conversationsAll';
import{ScholarChips}from'../Scholars';
const KEY='vr-path-v1';const PASS=6;
type Prog={done:Record<string,boolean>,gates:Record<string,{best:number,passed:boolean,tries:number}>};
const load=():Prog=>{try{const p=JSON.parse(localStorage.getItem(KEY)||'{}');return{done:p.done||{},gates:p.gates||{}}}catch{return{done:{},gates:{}}}};
const lab=(b:string)=>b==='checked'?'Checked at source':b==='secondary'?'Secondary only':'Verify';
const shuffle=<T,>(a:T[])=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const titleOf=(id:string)=>(conversations.find(c=>c.id===id) as unknown as{title?:string}|undefined)?.title;
type Item={q:string,opts:string[],a:number,why:string};
const mk=(id:string):Item[]=>checks[id].map(g=>{const idx=shuffle([0,1,2,3]);return{q:g.q,opts:idx.map(k=>g.o[k]),a:idx.indexOf(0),why:g.why}});
function Check({st,prog,setProg,next}:{st:PStage,prog:Prog,setProg:(p:Prog)=>void,next?:PStage}){
const[items,setItems]=useState<Item[]>(()=>mk(st.id));const[ans,setAns]=useState<(number|null)[]>(()=>items.map(()=>null));const[done,setDone]=useState(false);
const g=prog.gates[st.id];const score=ans.filter((a,i)=>a===items[i].a).length;
const submit=()=>{setDone(true);setProg({...prog,gates:{...prog.gates,[st.id]:{best:Math.max(g?.best||0,score),passed:!!g?.passed||score>=PASS,tries:(g?.tries||0)+1}}})};
const again=()=>{const n=mk(st.id);setItems(n);setAns(n.map(()=>null));setDone(false);window.scrollTo({top:0})};
return <div className="panel"><h2>Check: Stage {st.n}</h2><p>Pass with {PASS} of {items.length} to unlock {next?'Stage '+next.n:'the end of the path'}. {g?.passed&&<strong>Passed ✓ (best {g.best}/{items.length})</strong>}</p>
{items.map((it,i)=><div key={i} className="st-q"><p><strong>{i+1}. {it.q}</strong></p>{it.opts.map((o,k)=><label key={k} style={{display:'block',margin:'4px 0'}}><input type="radio" name={'pq-'+st.id+i} disabled={done} checked={ans[i]===k} onChange={()=>setAns(ans.map((x,j)=>j===i?k:x))}/> {o}{done&&k===it.a&&' ✓'}</label>)}{done&&<p className="hint">{ans[i]===it.a?'Correct. ':'Not quite. '}{it.why}</p>}</div>)}
{!done?<button className="primary" disabled={ans.some(a=>a===null)} onClick={submit}>Submit</button>:<><p><strong>Score: {score} of {items.length}</strong> {score>=PASS?'Passed.':'Review the lessons and try again.'}</p><button className="secondary" onClick={again}>Try again</button></>}</div>}
export default function PathCourse({onOpen,onTrack}:{onOpen:(p:string)=>void,onTrack?:(t:string)=>void}){
const[prog,setProgState]=useState<Prog>(load);const[cur,setCur]=useState(stages[0].id);const[view,setView]=useState<'lessons'|'check'>('lessons');
const setProg=(p:Prog)=>{setProgState(p);try{localStorage.setItem(KEY,JSON.stringify(p))}catch{}};
const open=(i:number)=>i===0||!!prog.gates[stages[i-1].id]?.passed;
const idx=Math.max(0,stages.findIndex(s=>s.id===cur));const st=stages[idx];
const doneN=(s:PStage)=>s.lessons.filter(l=>prog.done[l.id]).length;
const play=(id:string)=>{const t=titleOf(id);if(!t)return;try{sessionStorage.setItem('vr-sim',JSON.stringify({title:t,sc:false}))}catch{}onOpen('simulator')};
const sources=useMemo(()=>st.lessons.map(l=>l.src.filter(k=>S[k])),[st]);
return <div><div className="page-head"><span className="eyebrow">LEARNING PATH · PART OF THE STUDY COURSE</span><h1>Learning path</h1><p>One path through everything in Veritas: foundation, the Bible and its text, skeptics, the main worldviews, Orthodoxy, then specialist topics. Each stage ends with a check that opens the next. The transcendental argument, as Van Til and Bahnsen present it, is taught in Stage 1 and used in every stage after it. Every lesson shows how much of each source was actually read.</p></div>
<div className="va-tabs">{stages.map((s,i)=><button key={s.id} className={cur===s.id?'active':''} onClick={()=>{setCur(s.id);setView('lessons')}}>{open(i)?'':'🔒 '}Stage {s.n}{prog.gates[s.id]?.passed?' ✓':''}</button>)}</div>
{!open(idx)?<div className="panel"><h2>🔒 Locked</h2><p>Stage {st.n} opens after you pass the check for Stage {st.n-1} ({PASS} of 7).</p><button className="primary" onClick={()=>{setCur(stages[idx-1].id);setView('check')}}>Go to the Stage {st.n-1} check</button></div>:<>
<div className="panel"><h2>Stage {st.n}. {st.title}</h2><p>{st.intro}</p><p><strong>Transcendental thread:</strong> {st.thread}</p>{st.track&&onTrack&&<p><button className="text-btn" onClick={()=>onTrack(st.track!)}>Related: Track {st.track.toUpperCase()} in this Study course →</button></p>}<p className="hint">{doneN(st)} of {st.lessons.length} lessons marked done.</p>
<div className="va-tabs"><button className={view==='lessons'?'active':''} onClick={()=>setView('lessons')}>Lessons</button><button className={view==='check'?'active':''} onClick={()=>setView('check')}>Check{prog.gates[st.id]?.passed?' ✓':''}</button></div></div>
{view==='lessons'&&st.lessons.map((l,li)=><article className="ut-card st-lesson" key={l.id}><h3>{st.n}.{li+1} {l.title}</h3><p>{l.why}</p>
{l.pages.length>0&&<div className="st-actions">{l.pages.map(([p,n])=><button key={p+n} className="text-btn" onClick={()=>onOpen(p)}>Read: {n} →</button>)}</div>}
{l.drills.length>0&&<><h4>Practise in the Simulator</h4><div className="st-actions">{l.drills.map(d=>titleOf(d)?<button key={d} className="text-btn" onClick={()=>play(d)}>{titleOf(d)} →</button>:null)}</div></>}
{l.drills.length===0&&l.id==='s4-5'&&<p className="hint">No Simulator drills for Hinduism yet; they are planned.</p>}
{l.who.length>0&&<><h4>Who’s who</h4><ScholarChips ids={l.who}/></>}
{sources[li].length>0&&<details className="cv-src"><summary>Sources and what was read ({sources[li].length})</summary><ul className="ut-refs">{sources[li].map(k=><li key={k}><span className={'ut-badge ut-'+S[k].b}>{lab(S[k].b)}</span> <a href={S[k].u} target="_blank" rel="noopener noreferrer">{S[k].t} ↗</a></li>)}</ul></details>}
<div className="st-actions"><button className={prog.done[l.id]?'secondary':'primary'} onClick={()=>setProg({...prog,done:{...prog.done,[l.id]:!prog.done[l.id]}})}>{prog.done[l.id]?'Marked done ✓':'Mark lesson done'}</button></div></article>)}
{view==='check'&&<Check key={st.id} st={st} prog={prog} setProg={setProg} next={stages[idx+1]}/>}</>}
</div>}
