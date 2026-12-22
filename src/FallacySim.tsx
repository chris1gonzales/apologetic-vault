import {useEffect,useMemo,useState} from 'react';
import {fallacies} from './logicData';
import {scenarios,fallacyIds,type Scenario} from './fallacySimData';
import {Txt} from './LogicLab';
import {Ref} from './bibleLink';
const KEY='veritas-fallacy-sim-v1';
type Stat={n:number;ok:number};
type Store={stats:Record<string,Stat>;rounds:number;best:number};
const empty:Store={stats:{},rounds:0,best:0};
function load():Store{try{const v=JSON.parse(localStorage.getItem(KEY)||'null');return v&&typeof v==='object'&&v.stats?{...empty,...v}:empty}catch{return empty}}
const shortName=(id:string)=>{const f=fallacies.find(x=>x.id===id);const n=f?f.name:id;return n.replace(/ \(petitio principii\)/,'').replace('Unsupported slippery slope','Slippery slope').replace('Post hoc ergo propter hoc','Post hoc (false cause)').replace('Misplaced appeal to authority','Misplaced appeal to authority')};
function shuffle<T>(a:T[]):T[]{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function buildOptions(s:Scenario):string[]{
 const others=fallacyIds.filter(x=>x!==s.fid&&!s.near.includes(x));
 const extra=shuffle(others)[0];
 const base=s.level===2?[s.fid,...s.near,extra]:[s.fid,s.near[0],extra,shuffle(others.filter(x=>x!==extra&&x!==s.near[0]))[0]];
 return shuffle(Array.from(new Set(base)));
}
function pick(pool:Scenario[],stats:Record<string,Stat>,n:number):Scenario[]{
 const left=pool.slice();const out:Scenario[]=[];
 while(out.length<n&&left.length){
  const w=left.map(s=>{const st=stats[s.fid];return st&&st.n>0?1+2*(1-st.ok/st.n):1.5});
  const tot=w.reduce((a,b)=>a+b,0);let r=Math.random()*tot;let k=0;
  for(;k<left.length-1;k++){r-=w[k];if(r<=0)break}
  out.push(left.splice(k,1)[0]);
 }
 return out;
}
export default function FallacySim({openFallacy}:{openFallacy:(id:string)=>void}){
 const[store,setStore]=useState<Store>(load);
 const[side,setSide]=useState<'All'|'Skeptic'|'Christian'>('All');
 const[lvl,setLvl]=useState<0|1|2>(0);
 const[round,setRound]=useState<Scenario[]|null>(null);
 const[opts,setOpts]=useState<string[]>([]);
 const[i,setI]=useState(0);
 const[chosen,setChosen]=useState<string|null>(null);
 const[log,setLog]=useState<{s:Scenario;pick:string}[]>([]);
 const[done,setDone]=useState(false);
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch{}},[store]);
 const pool=useMemo(()=>scenarios.filter(s=>(side==='All'||s.side===side)&&(lvl===0||s.level===lvl)),[side,lvl]);
 function begin(){const r=pick(pool,store.stats,Math.min(10,pool.length));if(!r.length)return;setRound(r);setI(0);setChosen(null);setLog([]);setDone(false);setOpts(buildOptions(r[0]))}
 function answer(id:string){
  if(chosen||!round)return;const s=round[i];setChosen(id);
  setLog(l=>[...l,{s,pick:id}]);
  setStore(st=>{const cur=st.stats[s.fid]||{n:0,ok:0};return {...st,stats:{...st.stats,[s.fid]:{n:cur.n+1,ok:cur.ok+(id===s.fid?1:0)}}}});
 }
 function next(){
  if(!round)return;
  if(i>=round.length-1){const sc=log.filter(x=>x.pick===x.s.fid).length;setStore(st=>({...st,rounds:st.rounds+1,best:Math.max(st.best,Math.round(100*sc/round.length))}));setDone(true);return}
  const n=i+1;setI(n);setChosen(null);setOpts(buildOptions(round[n]));
 }
 const total=Object.values(store.stats).reduce((a,b)=>a+b.n,0);
 const right=Object.values(store.stats).reduce((a,b)=>a+b.ok,0);
 if(!round)return <div className="vl-article vl-wide">
  <div className="vl-callout"><strong>Fallacy simulator</strong><p>Read a short exchange and name the fallacy in it. Some arguments come from a skeptic, and some are weak arguments a Christian might make, because we need to catch both. Scripture comes first in each explanation. Fallacy names follow the Fallacy library, and a few scenarios carry a note where the label is debated.</p></div>
  <h3>Set up a round</h3>
  <div className="vl-tabs" role="group" aria-label="Whose argument">{(['All','Skeptic','Christian'] as const).map(x=><button key={x} className={side===x?'active':''} onClick={()=>setSide(x)}>{x==='All'?'Both sides':x==='Skeptic'?'Skeptic’s arguments':'Christian-side mistakes'}</button>)}</div>
  <div className="vl-tabs" role="group" aria-label="Level">{([[0,'All levels'],[1,'Level 1 · clear cases'],[2,'Level 2 · look-alikes']] as const).map(([v,t])=><button key={v} className={lvl===v?'active':''} onClick={()=>setLvl(v as 0|1|2)}>{t}</button>)}</div>
  <p className="hint">{pool.length} scenarios match. A round is up to 10, and fallacies you miss come up more often.</p>
  <div className="vl-actions"><button onClick={begin} disabled={!pool.length}>Start round</button></div>
  <h3>Your record</h3>
  {total===0?<p>No rounds yet.</p>:<><p>{right} correct of {total} answered · {store.rounds} rounds finished · best round {store.best}%</p>
  <div className="vl-glossary">{fallacyIds.map(id=>{const st=store.stats[id];return <div key={id} className="vl-term"><strong>{shortName(id)}</strong><p>{st?`${st.ok}/${st.n} correct`:'not seen yet'}</p></div>})}</div>
  <div className="vl-actions"><button onClick={()=>{if(window.confirm('Clear your fallacy simulator record on this device?'))setStore(empty)}}>Clear my record</button></div></>}
 </div>;
 if(done){
  const sc=log.filter(x=>x.pick===x.s.fid).length;const miss=log.filter(x=>x.pick!==x.s.fid);
  return <div className="vl-article vl-wide"><div className="vl-callout"><strong>Round finished: {sc} of {round.length}</strong><p>Your record is saved on this device.</p></div>
  {miss.length>0&&<div className="vl-notes"><strong>Review the ones you missed ({miss.length})</strong>{miss.map(m=><div key={m.s.id} style={{marginTop:12}}><p>{m.s.text}</p><p><em>You chose {shortName(m.pick)}. The answer is {shortName(m.s.fid)}.</em></p><p>{m.s.why}</p></div>)}</div>}
  <div className="vl-actions"><button onClick={begin}>Another round</button><button onClick={()=>setRound(null)}>Change settings</button></div></div>;
 }
 const s=round[i];
 return <div className="vl-article vl-wide">
  <div className="vl-question"><small>ARGUMENT {i+1} OF {round.length} · {s.side==='Skeptic'?'A SKEPTIC’S ARGUMENT':'A WEAK ARGUMENT FROM THE CHRISTIAN SIDE'} · LEVEL {s.level}</small>
   <p className="hint">{s.setup}</p><h3>{s.text}</h3>
   <p>Which fallacy is this?</p>
   {opts.map((o,k)=>{const cls=chosen?(o===s.fid?' right':o===chosen?' wrong':''):'';return <button key={o} className={'vl-option'+cls} disabled={!!chosen} onClick={()=>answer(o)}><span>{String.fromCharCode(65+k)}</span>{shortName(o)}</button>})}
  </div>
  {chosen&&<div className="vl-feedback" role="status"><p><strong>{chosen===s.fid?'Correct.':'Not quite.'} This is {shortName(s.fid)}.</strong></p>
   <p><strong>Scripture:</strong> {s.refs.map((r,k)=><span key={r}>{k>0&&' · '}<Ref r={r}/></span>)}</p>
   <p><strong>Why:</strong> <Txt t={s.why}/></p><p><strong>A better reply:</strong> <Txt t={s.fix}/></p>
   {s.debatable&&<p className="hint"><strong>Note on this label:</strong> {s.debatable}</p>}
   <div className="vl-actions"><button onClick={()=>openFallacy(s.fid)}>Open in the Fallacy library</button><button onClick={next}>{i>=round.length-1?'Finish round':'Next'}</button></div></div>}
  <div className="vl-actions"><button onClick={()=>setRound(null)}>Quit round</button></div>
 </div>;
}
