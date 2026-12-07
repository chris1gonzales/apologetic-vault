import {useState} from 'react';
import {menuGroups} from './SideMenu';
// Recently opened: the last few pages and contradiction cards, kept on this device only.
type Go={page:string;title:string;tab?:string;key?:string;hd?:string};
type Rec={k:string;label:string;sub:string;page:string;go?:Go};
const KEY='vr-recent',MAX=6;
const read=():Rec[]=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v.filter((r:Rec)=>r&&typeof r.k==='string'&&typeof r.label==='string'&&typeof r.page==='string').slice(0,MAX):[]}catch{return[]}};
const write=(v:Rec[])=>{try{localStorage.setItem(KEY,JSON.stringify(v.slice(0,MAX)))}catch{}};
const put=(r:Rec)=>write([r,...read().filter(x=>x.k!==r.k)]);
export function recordPage(p:string){const a=p.startsWith('hindu')?'hinduTexts':p==='comparisons'?'catholic':p;for(const g of menuGroups){const it=g.items.find(i=>i[0]===a);if(it){if(['home','search'].includes(a))return;put({k:'p:'+a,label:it[1],sub:g.label,page:a});return}}}
export function recordCard(g:Go){if(g.page==='torahQuran'&&g.hd)put({k:'c:'+g.hd,label:g.hd,sub:'Contradiction card',page:g.page,go:g})}
export default function RecentlyOpened({nav,go}:{nav:(p:any)=>void;go:(g:Go)=>void}){
const [items,setItems]=useState<Rec[]>(read);
if(!items.length)return null;
return <section className="whatsnew recent" aria-label="Recently opened"><div className="section-heading"><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Recently opened</h2></div><button className="text-btn" onClick={()=>{write([]);setItems([])}}>Clear</button></div>
<div className="wn-list">{items.map(r=><button key={r.k} className="wn-item" onClick={()=>r.go?go(r.go):nav(r.page)}><strong>{r.label}</strong><span className="wn-where">{r.sub}</span></button>)}</div></section>}
