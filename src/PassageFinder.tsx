import {useEffect,useRef,useState} from 'react';
import {lookupBible,lookupQuran,parseArabic,isQuran,type Corp,type Found} from './passage';
import {bibleHash,quranHash,openHash} from './inApp';
import './passage.css';
const cache:{[k:string]:any}={};
async function getJson(k:string,url:string){if(cache[k])return cache[k];const r=await fetch(url);if(!r.ok)throw Error('HTTP '+r.status);return cache[k]=await r.json()}
async function getText(k:string,url:string){if(cache[k])return cache[k];const r=await fetch(url);if(!r.ok)throw Error('HTTP '+r.status);return cache[k]=await r.text()}
const NTSTART=39;
function Box({n,start,kind,onOpen}:{n:number,start:string,kind:'bible'|'quran',onOpen?:(p:string)=>void}){
const [q,setQ]=useState(start),[tr,setTr]=useState<'bsb'|'kjv'>('bsb'),[orig,setOrig]=useState(true),[res,setRes]=useState<Found|null>(null),[busy,setBusy]=useState(false),[err,setErr]=useState(''),[copied,setCopied]=useState(false),[ctx,setCtx]=useState(0);
const run=useRef(0);const [wrong,setWrong]=useState<''|'quran'|'bible'>('');
async function find(text=q){const id=++run.current;setErr('');setWrong('');setCopied(false);const s=text.trim();if(!s){setRes(null);return}setBusy(true);
try{
 if(kind==='bible'&&isQuran(s)){if(id===run.current){setRes(null);setWrong('quran')}return}
 if(kind==='quran'&&!isQuran(s)&&/^[A-Za-z]/.test(s)&&!/^(q|qur|quran|qur.an|surah|sura)\b/i.test(s)){if(id===run.current){setRes(null);setWrong('bible')}return}
 if(kind==='quran'){const s2=isQuran(s)?s:'Q '+s;const [en,raw]=await Promise.all([getJson('pick','/corpus/pickthall.json'),orig?getText('qar','/corpus/quran-simple-v1.1.txt').catch(()=>''):Promise.resolve('')]);
  if(id!==run.current)return;if(!cache.qmap&&raw)cache.qmap=parseArabic(raw);setRes(lookupQuran(s2,en,orig?cache.qmap||null:null))}
 else if(isQuran(s)){const [en,raw]=await Promise.all([getJson('pick','/corpus/pickthall.json'),orig?getText('qar','/corpus/quran-simple-v1.1.txt').catch(()=>''):Promise.resolve('')]);
  if(id!==run.current)return;if(!cache.qmap&&raw)cache.qmap=parseArabic(raw);setRes(lookupQuran(s,en,orig?cache.qmap||null:null))}
 else{const en:Corp=await getJson(tr,tr==='bsb'?'/corpus/bsb.json':'/corpus/kjv.json');
  const first=s.match(/^(?:[123]|i{1,3})?\s*[A-Za-z][A-Za-z.' ]*/)?.[0]||'';
  let og:Corp|null=null;
  if(orig){const probe=lookupBible(s,en,null);const bk=probe.title.replace(/\s+[\d].*$/,'');const names=Object.keys(en);const idx=names.indexOf(bk);const isNT=idx>=NTSTART;
   try{og=await getJson(isNT?'grk':'heb',isNT?'/corpus/greek-sblgnt.json':'/corpus/hebrew-wlc.json')}catch(_){og=null}}
  if(id!==run.current)return;void first;setRes(lookupBible(s,en,og))}
}catch(e){if(id===run.current){setRes(null);setErr('Could not load the text: '+String(e)+'. Open the app once online so the texts can be stored.')}}
finally{if(id===run.current)setBusy(false)}}
useEffect(()=>{if(start)find(start)},[]);
useEffect(()=>{if(res&&q.trim())find()},[tr,orig]);
const isQ=res?.kind==='quran';
function copy(){if(!res||!res.items.length)return;const head=`${res.title} (${isQ?'Pickthall':tr.toUpperCase()})`;const body=res.items.map(i=>`${i.ref.split(':').pop()} ${i.en}`).join('\n');
 const t=head+'\n'+body;(navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>setCopied(true)).catch(()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');setCopied(true)}catch(_){}a.remove()})}
const book0=res?res.title.replace(/\s+\d.*$/,''):'';
const inHash=(ref:string)=>{const m=ref.match(/(\d+):(\d+)$/);if(!m)return null;return isQ?quranHash(+m[1],+m[2]):bibleHash(book0,+m[1],+m[2])};
const ctxSplit=(()=>{if(!res||res.error||!res.items.length||!ctx)return null;
 if(res.kind==='quran'){const pk:string[][]|undefined=cache.pick;if(!pk)return null;const pr=(r:string)=>{const m=r.match(/(\d+):(\d+)$/);return m?{c:+m[1],v:+m[2]}:null};const f=pr(res.items[0].ref),l=pr(res.items[res.items.length-1].ref);if(!f||!l||!pk[f.c-1]||!pk[l.c-1])return null;
  const bef:{ref:string,t:string}[]=[],aft:{ref:string,t:string}[]=[];
  for(let v=Math.max(1,f.v-ctx);v<f.v;v++)bef.push({ref:f.c+':'+v,t:pk[f.c-1][v-1]});
  for(let v=l.v+1;v<=Math.min(pk[l.c-1].length,l.v+ctx);v++)aft.push({ref:l.c+':'+v,t:pk[l.c-1][v-1]});
  return {bef,aft}}
const en:Corp|undefined=cache[tr];if(!en)return null;
 const pr=(r:string)=>{const m=r.match(/^(.*?)\s*(\d+):(\d+)$/);return m?{b:m[1].trim(),c:+m[2],v:+m[3]}:null};
 const f=pr(res.items[0].ref),l=pr(res.items[res.items.length-1].ref);if(!f||!l)return null;
 const book=Object.keys(en).find(k=>f.b.endsWith(k))||res.title.replace(/\s+\d.*$/,'');
 const fc=en[book]?.[f.c-1],lc=en[book]?.[l.c-1];if(!fc||!lc)return null;
 const bef:{ref:string,t:string}[]=[],aft:{ref:string,t:string}[]=[];
 for(let v=Math.max(1,f.v-ctx);v<f.v;v++)bef.push({ref:f.c+':'+v,t:fc[v-1]});
 for(let v=l.v+1;v<=Math.min(lc.length,l.v+ctx);v++)aft.push({ref:l.c+':'+v,t:lc[v-1]});
 return {bef,aft}})();
const label=res?.kind==='quran'?'Arabic':(res&&res.items[0]?.orig?'Original language':'Original');
return <div className="pf-box"><h2 style={{marginTop:0}}>{kind==='quran'?'Qur’an passage ':'Passage '}{n}</h2>
<form className="pf-row" onSubmit={e=>{e.preventDefault();find()}}>
<input type="search" name={'passage-'+n} aria-label={'Passage '+n+' reference'} autoComplete="off" placeholder={kind==='quran'?"e.g. 2:255-260 or Surah 18:9–26":"e.g. John 3:16-21 or Romans 8"} value={q} onChange={e=>setQ(e.target.value)}/>
<button type="submit">Find</button></form>
<div className="pf-row">{kind==='bible'&&<select name={'translation-'+n} aria-label="English text" value={tr} onChange={e=>setTr(e.target.value as any)}><option value="bsb">BSB (English)</option><option value="kjv">KJV (English)</option></select>}
<label style={{display:'flex',alignItems:'center',gap:4}}>Verses before and after <select name={'context-'+n} aria-label="Verses before and after" value={ctx} onChange={e=>setCtx(+e.target.value)}>{[0,1,2,3,5].map(x=><option key={x} value={x}>{x===0?'none':x}</option>)}</select></label>
<label style={{display:'flex',alignItems:'center',gap:4}}><input type="checkbox" name={'original-'+n} checked={orig} onChange={e=>setOrig(e.target.checked)}/>{kind==='quran'?'Arabic':'Hebrew or Greek'}</label></div>
<p className="pf-note">{kind==='quran'?'Qur’an English is Pickthall. Type the surah and verse, for example 2:255 or Q 112.':'This page finds Bible passages only.'}</p>
{wrong==='quran'&&<p className="pf-err">That looks like a Qur’an reference. This page is for the Bible. {onOpen&&<button type="button" className="text-btn" onClick={()=>onOpen('passageQuran')}>Open Find a Qur’an passage</button>}</p>}
{wrong==='bible'&&<p className="pf-err">That looks like a Bible reference. This page is for the Qur’an. {onOpen&&<button type="button" className="text-btn" onClick={()=>onOpen('passageFinder')}>Open Find a Bible passage</button>}</p>}
{busy&&<p>Looking…</p>}{err&&<p className="pf-err">{err}</p>}
{res?.error&&<p className="pf-err">{res.error}</p>}
{res&&!res.error&&<><div className="pf-row"><h3 style={{margin:0,flex:'1 1 auto'}}>{res.title} <small>({res.items.length} verse{res.items.length===1?'':'s'}; {isQ?'Pickthall':tr.toUpperCase()})</small></h3><button type="button" onClick={copy}>{copied?'Copied ✓':'Copy'}</button><button type="button" onClick={()=>{setRes(null);setQ('')}}>Clear</button></div>
{res.note&&<p className="pf-note">{res.note}</p>}
{!isQ&&orig&&res.items.some(i=>i.orig)&&<p className="pf-note">Hebrew and Greek lines are matched by verse number and can be offset in places (for example Psalm titles).</p>}
{ctxSplit?.bef.map(i=><p key={'b'+i.ref} className="pf-note" style={{margin:'2px 0'}}><sup>{i.ref}</sup> {i.t}</p>)}{res.items.map(i=><div key={i.ref} className="pf-v"><p style={{margin:0}}><sup>{inHash(i.ref)?<a href={inHash(i.ref)!} title={isQ?'Open in the Qur’an Reader':'Open in the Bible Reader'} onClick={e=>{e.preventDefault();openHash(inHash(i.ref)!)}}>{i.ref}</a>:i.ref}{i.url&&<a href={i.url} target="_blank" rel="noopener noreferrer" title={isQ?'Open on Quran.com (internet required)':'NASB on Bible Hub (internet required)'} style={{marginLeft:3,opacity:.75}}>{isQ?'Quran.com↗':'NASB↗'}</a>}</sup> {i.en}</p>
{orig&&i.orig&&<p className="pf-o" lang={isQ?'ar':/[Ͱ-Ͽἀ-῿]/.test(i.orig)?'grc':'he'} dir={isQ||!/[Ͱ-Ͽἀ-῿]/.test(i.orig)?'rtl':'ltr'}>{i.orig}</p>}</div>)}
{ctxSplit?.aft.map(i=><p key={'a'+i.ref} className="pf-note" style={{margin:'2px 0'}}><sup>{i.ref}</sup> {i.t}</p>)}{ctxSplit&&<p className="pf-note">Greyed verses are context from the same chapter; Copy does not include them.</p>}<span className="pf-note">{label} text is stored on this device; links open the NASB or Quran.com when you are online.</span></>}
</div>}
export default function PassageFinder({kind='bible',onOpen}:{kind?:'bible'|'quran',onOpen?:(p:string)=>void}){
const [two,setTwo]=useState(false);const Q=kind==='quran';
return <><div className="page-head"><span className="eyebrow">OFFLINE {Q?'QUR’AN':'SCRIPTURE'} · VERSION 3.115</span><h1>{Q?'Find a Qur’an passage':'Find a Bible passage'}</h1>{Q?<p>Type a surah and verse or range and read it straight away, with the Arabic beside it. Examples: <b>2:255-260</b>, <b>Surah 18:9–26</b>, <b>Q 112</b>. Everything is stored on this device, so it works offline. The Qur’an text is shown so it can be tested by Scripture (Isaiah 8:20; Galatians 1:8).</p>:<p>Type a Bible reference or range and read it straight away, with the Hebrew or Greek beside it. Examples: <b>Gen 1:1–2:3</b>, <b>John 3:16-21</b>, <b>Psalm 22–24</b>, <b>Romans 8</b>. Everything is stored on this device, so it works offline. Scripture is the highest standard (Isaiah 8:20; Galatians 1:8).</p>}</div>
<div className="pf-grid"><Box n={1} start="" kind={kind} onOpen={onOpen}/>{two&&<Box n={2} start="" kind={kind} onOpen={onOpen}/>}</div>
<div className="pf-row">{!two?<button type="button" onClick={()=>setTwo(true)}>＋ Compare with a second passage</button>:<button type="button" onClick={()=>setTwo(false)}>Remove the second passage</button>}</div>
<div className="panel"><h2>Texts and licensing</h2><p>{Q?'Qur’an English: Pickthall. Arabic: Tanzil simple text. Reference links open Quran.com when you are online.':'BSB and KJV are public domain. Hebrew: Open Scriptures Hebrew Bible (WLC), CC BY 4.0. Greek: SBL Greek New Testament, CC BY 4.0. The NASB is linked to Bible Hub, not stored.'}</p></div></>}
