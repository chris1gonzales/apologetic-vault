import {ps,accessLabel,statusLabel} from './primarySources';
const base=(t:string)=>t.split(/[(:,]/)[0].trim();
export default function SrcLink({ids}:{ids:string[]}){
const list=ids.map(id=>ps(id)).filter((p):p is NonNullable<ReturnType<typeof ps>>=>!!p);
const count:Record<string,number>={};list.forEach(p=>{const b=base(p.title);count[b]=(count[b]||0)+1});
const label=(t:string)=>{const b=base(t);if(count[b]<2)return b;const y=t.match(/\b(1[5-9]\d\d|20\d\d)\b/);const part=t.match(/Part (?:I{1,3}|IV|V)\b/);return b+(y&&!b.includes(y[1])?' '+y[1]:'')+(part?' '+part[0]:'')};
return <span className="srclinks" style={{fontSize:'.85em'}}>{list.map(p=>{const acc=p.access==='open'?'free':p.access==='paywall'?'paywall':'library';const tip=accessLabel[p.access]+' · '+statusLabel[p.status]+' · '+p.title;
if(!p.url||p.url==='#')return <span key={p.id} title={tip+' (print or library source; no link)'} style={{marginRight:8,whiteSpace:'nowrap',opacity:.85}}>[{label(p.title)} · {acc}]</span>;
return <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer" title={tip} style={{marginRight:8,whiteSpace:'nowrap'}}>[{label(p.title)} ↗ {acc}]</a>})}</span>}
