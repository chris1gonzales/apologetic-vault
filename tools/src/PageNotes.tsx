import{useEffect,useMemo,useState}from 'react';
import './pagenotes.css';
// Notes pinned to pages and topics. Stored in this browser only (localStorage). Included in the research backups.
export type PN={id:string;key:string;hash:string;page:string;label:string;text:string;created:string;updated:string};
const KEY='veritas-page-notes';
const EV='veritas-page-notes-changed';
export function readPageNotes():PN[]{try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v.filter(isPN):[]}catch{return[]}}
function isPN(x:any):x is PN{return x&&typeof x==='object'&&typeof x.id==='string'&&typeof x.key==='string'&&typeof x.text==='string'&&typeof x.hash==='string'&&typeof x.page==='string'&&typeof x.label==='string'&&typeof x.created==='string'&&typeof x.updated==='string'}
function write(a:PN[]){try{localStorage.setItem(KEY,JSON.stringify(a))}catch{alert('Could not save the note (browser storage is full or blocked). Export a backup now.')}window.dispatchEvent(new Event(EV))}
// Merge notes from a backup: keep existing, add new ids, take the newer copy when the same id exists.
export function mergePageNotes(incoming:unknown):number{if(!Array.isArray(incoming))return 0;const ok=incoming.filter(isPN);const cur=readPageNotes();const m=new Map(cur.map(n=>[n.id,n]));let added=0;for(const n of ok){const o=m.get(n.id);if(!o){m.set(n.id,n);added++}else if(n.updated>o.updated)m.set(n.id,n)}write([...m.values()]);return added}
function ctx(){const h=location.hash.slice(1);const i=h.indexOf('?');const page=i<0?h:h.slice(0,i);const p=new URLSearchParams(i<0?'':h.slice(i+1));return{page:page||'home',key:[page||'home',p.get('id')||'',p.get('tab')||''].join('|'),hash:location.hash||'#home'}}
function heading(){const el=document.querySelector('main h1');return (el?.textContent||'').trim().slice(0,80)}
function useNotes(){const[n,setN]=useState<PN[]>(readPageNotes);useEffect(()=>{const f=()=>setN(readPageNotes());window.addEventListener(EV,f);window.addEventListener('storage',f);return()=>{window.removeEventListener(EV,f);window.removeEventListener('storage',f)}},[]);return n}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const fmt=(s:string)=>{try{return new Date(s).toLocaleString([], {dateStyle:'medium',timeStyle:'short'})}catch{return s}};
function NoteRow({n,compact}:{n:PN;compact?:boolean}){
 const[edit,setEdit]=useState(false);const[t,setT]=useState(n.text);const[l,setL]=useState(n.label);
 const save=()=>{if(!t.trim())return;write(readPageNotes().map(x=>x.id===n.id?{...x,text:t.trim(),label:l.trim(),updated:new Date().toISOString()}:x));setEdit(false)};
 const del=()=>{if(confirm('Delete this note?'))write(readPageNotes().filter(x=>x.id!==n.id))};
 return <div className="pn-note">
  {edit?<><input className="pn-input" value={l} onChange={e=>setL(e.target.value)} placeholder="Topic or heading (optional)" aria-label="Topic or heading"/><textarea className="pn-text" value={t} onChange={e=>setT(e.target.value)} rows={5} aria-label="Note text"/><div className="pn-actions"><button className="primary" onClick={save}>Save</button><button className="secondary" onClick={()=>{setEdit(false);setT(n.text);setL(n.label)}}>Cancel</button></div></>
  :<>{n.label&&<strong className="pn-label">{n.label}</strong>}<p className="pn-body">{n.text}</p><small className="pn-meta">{compact?<>{n.page} · </>:null}{fmt(n.updated)}</small><div className="pn-actions">{compact&&<a className="secondary pn-open" href={n.hash} onClick={()=>{}}>Open page</a>}<button className="secondary" onClick={()=>setEdit(true)}>Edit</button><button className="secondary" onClick={del}>Delete</button></div></>}
 </div>}
// Floating button and panel, shown on every page except the notes page.
export default function PageNotes(){
 const notes=useNotes();const[open,setOpen]=useState(false);const[c,setC]=useState(ctx);const[t,setT]=useState('');const[l,setL]=useState('');const[title,setTitle]=useState('');
 useEffect(()=>{const f=()=>{setC(ctx());setTitle(heading())};window.addEventListener('hashchange',f);window.addEventListener('popstate',f);f();return()=>{window.removeEventListener('hashchange',f);window.removeEventListener('popstate',f)}},[]);
 useEffect(()=>{if(open){setC(ctx());setTitle(heading())}},[open]);
 useEffect(()=>{if(!open)return;const k=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k)},[open]);
 const mine=useMemo(()=>notes.filter(n=>n.key===c.key).sort((a,b)=>b.updated.localeCompare(a.updated)),[notes,c.key]);
 if(c.page==='notes')return null;
 const add=()=>{if(!t.trim())return;const now=new Date().toISOString();write([...readPageNotes(),{id:uid(),key:c.key,hash:c.hash,page:title||c.page,label:l.trim(),text:t.trim(),created:now,updated:now}]);setT('');setL('')};
 return <>
  <button className="pn-fab" onClick={()=>setOpen(o=>!o)} aria-expanded={open} aria-label="Notes on this page">✎ Notes{mine.length?` (${mine.length})`:''}</button>
  {open&&<div className="pn-panel" role="dialog" aria-label="Notes on this page">
   <div className="pn-head"><strong>Notes on: {title||c.page}</strong><button className="secondary" onClick={()=>setOpen(false)} aria-label="Close notes">Close</button></div>
   <input className="pn-input" value={l} onChange={e=>setL(e.target.value)} placeholder="Topic or heading (optional)" aria-label="Topic or heading"/>
   <textarea className="pn-text" value={t} onChange={e=>setT(e.target.value)} rows={4} placeholder="Write a note or thought about this page…" aria-label="New note"/>
   <div className="pn-actions"><button className="primary" onClick={add} disabled={!t.trim()}>Add note</button></div>
   <div className="pn-list">{mine.length===0?<p className="pn-empty">No notes on this page yet.</p>:mine.map(n=><NoteRow key={n.id} n={n}/>)}</div>
   <small className="pn-meta">Saved in this browser only. Use Export research backup on the Notes page.</small>
  </div>}
 </>}
// List of all page notes, with search, for the Notes page.
export function PageNotesList(){
 const notes=useNotes();const[q,setQ]=useState('');
 const list=useMemo(()=>{const s=q.trim().toLowerCase();return notes.filter(n=>!s||(n.text+' '+n.label+' '+n.page).toLowerCase().includes(s)).sort((a,b)=>b.updated.localeCompare(a.updated))},[notes,q]);
 return <><h2>My notes on pages</h2><p className="pn-meta">Notes you wrote with the ✎ Notes button on any page. Stored in this browser; included in the backups.</p>
  <input className="pn-input" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search my page notes…" aria-label="Search page notes"/>
  {list.length===0?<p className="pn-empty">{notes.length?'No notes match.':'No page notes yet. Open any page and use the ✎ Notes button.'}</p>:<div className="pn-list">{list.map(n=><NoteRow key={n.id} n={n} compact/>)}</div>}</>}
