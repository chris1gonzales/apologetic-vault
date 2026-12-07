import {useEffect,useMemo,useState} from 'react';
import books from './bibleBooks.json';
import {bibleHubUrl} from './bibleLink';
import {hashParams,bibleBookName} from './inApp';
const fromHash=()=>{const p=hashParams('bibleReader');if(!p)return null;const b=bibleBookName(p.get('b')||'');const c=+(p.get('c')||0),v=+(p.get('v')||0);return books.some(x=>x.name===b)&&c>0?{b,c,v}:null};
type Corp=Record<string,string[][]>;
const files:Record<string,string>={bsb:'/corpus/bsb.json',kjv:'/corpus/kjv.json',heb:'/corpus/hebrew-wlc.json',grk:'/corpus/greek-sblgnt.json'};
const NT=books.slice(39).map(b=>b.name);
const cache:Record<string,Corp>={};
async function load(k:string){if(cache[k])return cache[k];const r=await fetch(files[k]);if(!r.ok)throw Error('HTTP '+r.status);return cache[k]=await r.json()}
export default function BibleReader(){
const h0=fromHash();
const [book,setBook]=useState(h0?.b||'John'),[ch,setCh]=useState(h0?.c||3),[hv,setHv]=useState(h0?.v||0),[tr,setTr]=useState<'bsb'|'kjv'>('bsb'),[orig,setOrig]=useState(true),[q,setQ]=useState(''),[around,setAround]=useState(0);
const [main,setMain]=useState<Corp|null>(null),[og,setOg]=useState<Corp|null>(null),[err,setErr]=useState('');
const isNT=NT.includes(book),ok=isNT?'grk':'heb';
useEffect(()=>{let on=true;setErr('');load(tr).then(d=>on&&setMain(d)).catch(e=>on&&setErr(String(e)));return()=>{on=false}},[tr]);
useEffect(()=>{if(!orig)return;let on=true;setOg(null);load(ok).then(d=>on&&setOg(d)).catch(e=>on&&setErr(String(e)));return()=>{on=false}},[orig,ok]);
const info=books.find(b=>b.name===book)!;
const chapters=main?.[book]?.length||info.chapters||1;
const verses=main?.[book]?.[ch-1]||[];const ov=og?.[book]?.[ch-1]||[];
const hits=useMemo(()=>{const s=q.trim().toLowerCase();if(s.length<3||!main)return[];const out:{b:string,c:number,v:number,t:string}[]=[];for(const b of books){const bk=main[b.name];if(!bk)continue;bk.forEach((cv,ci)=>cv.forEach((t,vi)=>{if(out.length<60&&t.toLowerCase().includes(s))out.push({b:b.name,c:ci+1,v:vi+1,t})}))}return out},[q,main]);
const go=(b:string,c:number,v=0)=>{setBook(b);setCh(c);setHv(v);setQ('')};
useEffect(()=>{const f=()=>{const x=fromHash();if(x){setBook(x.b);setCh(x.c);setHv(x.v);setQ('')}};window.addEventListener('popstate',f);return()=>window.removeEventListener('popstate',f)},[]);
useEffect(()=>{if(hv&&verses.length){const el=document.getElementById('bv-'+hv);if(el)el.scrollIntoView({block:'center'})}},[hv,book,ch,verses.length]);
return <><div className="page-head"><span className="eyebrow">OFFLINE SCRIPTURE · VERSION 3.26</span><h1>Bible Reader</h1><p>The whole Bible stored on this device: Berean Standard Bible or KJV in English, with the Hebrew (Westminster Leningrad Codex) or Greek (SBL Greek New Testament) beside it. Scripture is the highest standard of truth here; each verse links to the NASB on Bible Hub when you are online.</p></div>
<div className="panel"><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
<select name="book-1" aria-label="Book" value={book} onChange={e=>go(e.target.value,1,0)}>{books.map(b=><option key={b.name}>{b.name}</option>)}</select>
<select name="chapter-2" aria-label="Chapter" value={ch} onChange={e=>{setCh(+e.target.value);setHv(0)}}>{Array.from({length:chapters},(_,i)=><option key={i} value={i+1}>Chapter {i+1}</option>)}</select>
<select name="english-text-3" aria-label="English text" value={tr} onChange={e=>setTr(e.target.value as any)}><option value="bsb">BSB (English)</option><option value="kjv">KJV (English)</option></select>
<label style={{display:'flex',alignItems:'center',gap:4}}><input name="checkbox-4" type="checkbox" checked={orig} onChange={e=>setOrig(e.target.checked)}/>{isNT?'Greek':'Hebrew'}</label></div>
<label style={{display:'flex',alignItems:'center',gap:4,marginTop:8}}>Search results: verses before and after <select name="around-6" aria-label="Verses before and after each search result" value={around} onChange={e=>setAround(+e.target.value)}>{[0,1,2,3,5].map(n=><option key={n} value={n}>{n===0?'none':n}</option>)}</select></label>
<input name="search-the-english-text-5" autoComplete="off" aria-label="Search the English text" placeholder="Search the whole Bible (3+ letters)…" value={q} onChange={e=>setQ(e.target.value)} style={{marginTop:8,width:'100%'}}/>
<div style={{display:'flex',gap:8,marginTop:8,flexWrap:'wrap'}}><button disabled={ch<=1} onClick={()=>{setCh(ch-1);setHv(0)}}>‹ Prev</button><button disabled={ch>=chapters} onClick={()=>{setCh(ch+1);setHv(0)}}>Next ›</button><a href={bibleHubUrl(`${book} ${ch}`)||'#'} target="_blank" rel="noopener noreferrer">Read {book} {ch} in the NASB on Bible Hub ↗</a></div></div>
{err&&<div className="panel">Could not load text: {err}. Open the app once online so the text can be stored.</div>}
{q.trim().length>=3?<div className="panel"><h2>{hits.length>=60?'First 60 matches':hits.length+' matches'}</h2>{hits.map(h=>{const cv=main?.[h.b]?.[h.c-1]||[];const from=Math.max(1,h.v-around),to=Math.min(cv.length,h.v+around);const lines=around>0?Array.from({length:to-from+1},(_,i)=>from+i):[h.v];return <div key={h.b+h.c+h.v} style={{marginBottom:10}}>{lines.map(v=>v===h.v?<p key={v} style={{margin:'2px 0'}}><a href="#" onClick={e=>{e.preventDefault();go(h.b,h.c,h.v)}}><b>{h.b} {h.c}:{h.v}</b></a> {h.t}</p>:<p key={v} style={{margin:'2px 0',opacity:.7,fontSize:'.95em'}}><sup>{h.c}:{v}</sup> {cv[v-1]}</p>)}</div>})}{around>0&&<p className="hint">Context stays inside the same chapter.</p>}</div>:
<div className="panel"><h2>{book} {ch}</h2>{!main&&!err&&<p>Loading…</p>}{verses.map((t,i)=><div key={i} id={'bv-'+(i+1)} style={{marginBottom:10,...(hv===i+1?{background:'rgba(255,214,102,.25)',borderRadius:6,padding:'4px 6px'}:{})}}><p style={{margin:0}}><sup><a href={bibleHubUrl(`${book} ${ch}:${i+1}`)||'#'} target="_blank" rel="noopener noreferrer" title="NASB on Bible Hub">{i+1}</a></sup> {t}</p>{orig&&ov[i]&&<p lang={isNT?'grc':'he'} dir={isNT?'ltr':'rtl'} style={{margin:'2px 0 0',opacity:.85,fontSize:'1.05em'}}>{ov[i]}</p>}</div>)}</div>}
<div className="panel"><h2>Texts and licensing</h2><p>BSB: Berean Standard Bible, public domain (released by Bible Hub / Berean Bible). KJV: public domain. Hebrew: Open Scriptures Hebrew Bible (WLC), CC BY 4.0. Greek: SBL Greek New Testament, CC BY 4.0, © Society of Biblical Literature and Logos Bible Software. The NASB is copyrighted by The Lockman Foundation, so it is linked, not stored.</p></div></>}
