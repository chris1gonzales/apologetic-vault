import {useEffect,useMemo,useState} from 'react';
import {parseArabic} from './passage';
import {hashParams} from './inApp';
import {SURAHS} from './surahs';
const cache:Record<string,any>={};
async function getJson(url:string){if(cache[url])return cache[url];const r=await fetch(url);if(!r.ok)throw Error('HTTP '+r.status);return cache[url]=await r.json()}
async function getAr(){if(cache.ar)return cache.ar;const r=await fetch('/corpus/quran-simple-v1.1.txt');if(!r.ok)throw Error('HTTP '+r.status);return cache.ar=parseArabic(await r.text())}
const fromHash=()=>{const p=hashParams('quranReader');if(!p)return null;const s=+(p.get('s')||0),a=+(p.get('a')||0);return s>=1&&s<=114?{s,a}:null};
export default function QuranReader(){
const h0=fromHash();
const [s,setS]=useState(h0?.s||1),[hv,setHv]=useState(h0?.a||0),[orig,setOrig]=useState(true),[q,setQ]=useState(''),[around,setAround]=useState(0);
const [en,setEn]=useState<string[][]|null>(null),[ar,setAr]=useState<Record<string,string>|null>(null),[err,setErr]=useState('');
useEffect(()=>{let on=true;getJson('/corpus/pickthall.json').then(d=>on&&setEn(d)).catch(e=>on&&setErr('Could not load the text ('+String(e)+'). Open the app once online so the texts can be stored.'));return()=>{on=false}},[]);
useEffect(()=>{if(!orig)return;let on=true;getAr().then(d=>on&&setAr(d)).catch(()=>on&&setAr(null));return()=>{on=false}},[orig]);
useEffect(()=>{const f=()=>{const x=fromHash();if(x){setS(x.s);setHv(x.a);setQ('')}};window.addEventListener('popstate',f);return()=>window.removeEventListener('popstate',f)},[]);
const verses=en?.[s-1]||[];
useEffect(()=>{if(hv&&verses.length){const el=document.getElementById('qv-'+hv);if(el)el.scrollIntoView({block:'center'})}},[hv,s,verses.length]);
const hits=useMemo(()=>{const t=q.trim().toLowerCase();if(t.length<3||!en)return[];const out:{c:number,v:number,t:string}[]=[];en.forEach((sv,ci)=>sv.forEach((x,vi)=>{if(out.length<60&&x.toLowerCase().includes(t))out.push({c:ci+1,v:vi+1,t:x})}));return out},[q,en]);
const go=(n:number,a=0)=>{setS(n);setHv(a);setQ('')};
const link=(c:number,v:number)=>`https://quran.com/${c}:${v}`;
return <><div className="page-head"><span className="eyebrow">OFFLINE QUR’AN · VERSION 3.120</span><h1>Qur’an Reader</h1><p>All 114 surahs stored on this device: Pickthall’s 1930 English with the Arabic beside it. The Qur’an is shown so it can be tested by Scripture (Isaiah 8:20; Galatians 1:8). Each verse number links to Quran.com when you are online.</p></div>
<div className="panel"><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
<select name="surah-1" aria-label="Surah" value={s} onChange={e=>go(+e.target.value)}>{SURAHS.map((n,i)=><option key={n} value={i+1}>{i+1}. {n}</option>)}</select>
<label style={{display:'flex',alignItems:'center',gap:4}}><input name="arabic-2" type="checkbox" checked={orig} onChange={e=>setOrig(e.target.checked)}/>Arabic</label></div>
<label style={{display:'flex',alignItems:'center',gap:4,marginTop:8}}>Search results: verses before and after <select name="around-3" aria-label="Verses before and after each search result" value={around} onChange={e=>setAround(+e.target.value)}>{[0,1,2,3,5].map(n=><option key={n} value={n}>{n===0?'none':n}</option>)}</select></label>
<input name="search-the-english-text-4" autoComplete="off" aria-label="Search the English text of the Qur’an" placeholder="Search the whole Qur’an in English (3+ letters)…" value={q} onChange={e=>setQ(e.target.value)} style={{marginTop:8,width:'100%'}}/>
<div style={{display:'flex',gap:8,marginTop:8,flexWrap:'wrap'}}><button disabled={s<=1} onClick={()=>go(s-1)}>‹ Prev</button><button disabled={s>=114} onClick={()=>go(s+1)}>Next ›</button></div></div>
{err&&<p className="pf-err">{err}</p>}
{q.trim().length>=3?<div className="panel"><h2>{hits.length>=60?'First 60 matches':hits.length+' matches'}</h2>{hits.map(h=>{const sv=en?.[h.c-1]||[];const from=Math.max(1,h.v-around),to=Math.min(sv.length,h.v+around);const lines=around>0?Array.from({length:to-from+1},(_,i)=>from+i):[h.v];return <div key={h.c+':'+h.v} style={{marginBottom:10}}>{lines.map(v=>v===h.v?<p key={v} style={{margin:'2px 0'}}><a href="#" onClick={e=>{e.preventDefault();go(h.c,h.v)}}><b>Q {h.c}:{h.v}</b></a> {h.t}</p>:<p key={v} style={{margin:'2px 0',opacity:.7,fontSize:'.95em'}}><sup>{h.c}:{v}</sup> {sv[v-1]}</p>)}</div>})}{around>0&&<p className="hint">Context stays inside the same surah.</p>}</div>:
<div className="panel"><h2>Surah {s}: {SURAHS[s-1]}</h2>{!en&&!err&&<p>Loading…</p>}{verses.map((t,i)=><div key={i} id={'qv-'+(i+1)} style={{marginBottom:10,...(hv===i+1?{background:'rgba(255,214,102,.25)',borderRadius:6,padding:'4px 6px'}:{})}}><p style={{margin:0}}><sup><a href={link(s,i+1)} target="_blank" rel="noopener noreferrer" title="Open on Quran.com (internet required)">{i+1}</a></sup> {t}</p>{orig&&ar?.[s+':'+(i+1)]&&<p lang="ar" dir="rtl" style={{margin:'2px 0 0',opacity:.9,fontSize:'1.15em'}}>{ar[s+':'+(i+1)]}</p>}</div>)}</div>}
<div className="panel"><h2>Texts and licensing</h2><p>English: Pickthall, 1930 (public domain). Arabic: Tanzil simple text. The Arabic is matched to the English by verse number and can be offset in places. Links open Quran.com when you are online.</p></div></>}
