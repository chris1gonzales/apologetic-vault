import * as data from './data';
import * as tqTexts from './tqTexts';
import * as tqExtra from './tqExtra';
import * as tqIndex from './tqIndex';
import * as tqAbrogation from './tqAbrogation';
import * as tqDoctrine from './tqDoctrine';
import * as torahQuranData from './torahQuranData';
import * as tqContradictions from './tqContradictions';
import * as quranComparisons from './quranComparisons';
import * as manuscriptData from './manuscriptData';
import * as textualPositions from './textualPositions';
import * as hinduData from './hinduData';
import * as shiaSunniData from './shiaSunniData';
import {lessons as courseLessons} from './studyData';
import {trackA as trackALessons} from './trackA';
import {trackB as trackBLessons} from './trackB';
import {trackC as trackCLessons} from './trackC';
import * as understandingTextData from './understandingTextData';
import * as logicData from './logicData';
import * as logicLabData from './logicLabData';
import * as worldviews from './worldviews';
import * as confessionsMod from './confessions';
import * as primarySources from './primarySources';
import * as historyData from './historyData';
import * as publicLibrary from './publicLibrary';
import * as rtsResources from './rtsResources';
import { conversations } from './conversationsAll';
import {allOT} from './otherTeachingsData';
import {heresies as heresyList} from './heresiesData';
import {iAmSearch} from './iAmStatements';
import {ntMethodSearch} from './ntMethod';
import {synopticSearch} from './synopticQ';
import {raptureSearch} from './raptureTiming';
import {sonOfManSearch} from './sonOfMan';
import apologeticsFramework from './apologeticsFrameworkData.json';
import muhammadQuran from './muhammadQuranData.json';
import textualCriticism from './textualCriticismData.json';
import wordFaith from './wordFaithExegesis.json';
import c1689 from './c1689.json';

export type Entry={t:string;x:string;a:string;p:string;l:string;s?:string;f?:string;f2?:string;hd?:string;tab?:string;key?:string};
export const AREAS=['1689 Confession & creeds','Islam & the Qur’an','Manuscripts & textual criticism','Roman Catholicism','LDS & Jehovah’s Witnesses','Apologetics method','Other teachings','Study modules','Sources & libraries','Scripture','Gospels & Christ'] as const;
const A=(n:number)=>AREAS[n];
const TK=['title','topic','name','heading','subject','term','passage','question','q','label','book','id'];
const SKIP=/^(https?:\/\/|\/|#)/;
function strs(v:unknown,out:string[],depth=0){if(depth>8)return;if(typeof v==='string'){if(v.trim()&&!SKIP.test(v))out.push(v.trim())}else if(Array.isArray(v))v.forEach(x=>strs(x,out,depth+1));else if(v&&typeof v==='object')Object.values(v as Record<string,unknown>).forEach(x=>strs(x,out,depth+1))}
function titleOf(o:unknown,fb:string):string{if(typeof o==='string')return o.slice(0,80);if(Array.isArray(o)){const f=o.find(x=>typeof x==='string');return f?String(f).slice(0,80):fb}if(o&&typeof o==='object'){const r=o as Record<string,unknown>;for(const k of TK){const v=r[k];if(typeof v==='string'&&v.trim().length>2)return v.trim().slice(0,90)}}return fb}
const clean=(s:string)=>s.replace(/\s+/g,' ').trim();
function add(out:Entry[],o:unknown,fb:string,p:string,a:string,s?:string,tab?:string,key?:string,hd?:string){const parts:string[]=[];strs(o,parts);const x=clean(parts.join(' · '));if(x.length<12)return;const t=clean(titleOf(o,fb));out.push({t,x,a,p,l:(t+' '+x).toLowerCase(),s,tab,key,hd:hd==='\u0000'?undefined:hd||(tab?fb:undefined)})}
function walk(out:Entry[],mod:Record<string,unknown>,p:string,a:string,skip:string[]=[],tab?:string){for(const [k,v] of Object.entries(mod)){if(k==='default'||typeof v==='function'||skip.includes(k))continue;if(Array.isArray(v))v.forEach((it,i)=>add(out,it,k+' '+(i+1),p,a,undefined,tab,undefined,'\u0000'));else if(v&&typeof v==='object'){const vals=Object.entries(v as Record<string,unknown>);if(vals.length&&vals.every(([,x])=>x&&typeof x==='object'))vals.forEach(([kk,it])=>add(out,it,kk,p,a,undefined,tab,undefined,'\u0000'));else add(out,v,k,p,a,undefined,tab,undefined,'\u0000')}}}
let built:Entry[]|null=null;
export function buildStatic():Entry[]{if(built)return built;const out:Entry[]=[];
heresyList.forEach(h=>add(out,{name:h.name+(h.kind?' (doctrinal error)':' (heresy)'),t:h.teaching,w:h.who,s:h.scripture,a:h.answer,c:h.confession,o:h.opponents},h.name,'heresies',A(6),undefined,undefined,h.id));
(data.studies as unknown as {id:string}[]).forEach(s=>add(out,s,s.id,'study',A(7),s.id));
(data.scenarios as unknown[]).forEach((s,i)=>add(out,s,'Scenario '+(i+1),'simulator',A(7)));
(conversations as unknown[]).forEach((c,i)=>add(out,c,'Conversation '+(i+1),'simulator',A(7)));
{const TQ='torahQuran',AQ=A(1);const accT:Record<string,string>={};[...torahQuranData.accounts,...tqExtra.extra].forEach(a=>{accT[a.id]=a.topic});
Object.entries(tqTexts.tqTexts).forEach(([id,v])=>add(out,{title:(accT[id]||id)+': verse texts',...v},accT[id]||id,TQ,AQ,undefined,'accounts',id,accT[id]));
torahQuranData.accounts.forEach(a=>add(out,a,a.topic,TQ,AQ,undefined,'accounts',a.id,a.topic));
tqExtra.extra.forEach(a=>add(out,a,a.topic,TQ,AQ,undefined,'accounts',a.id,a.topic));
Object.entries(tqExtra.baseMeta).forEach(([id,m])=>add(out,{title:(accT[id]||id)+': manuscripts and sources',...m},accT[id]||id,TQ,AQ,undefined,'accounts',id,accT[id]));
add(out,torahQuranData.standard,'The unmoving standard',TQ,AQ,undefined,'standard');add(out,{title:'Method',m:torahQuranData.method},'Method',TQ,AQ,undefined,'method');
tqIndex.rows.forEach(r=>add(out,r,r.subject,TQ,AQ,undefined,'parallels'));
tqAbrogation.abVerses.forEach(x=>add(out,{title:'Abrogation verse '+x.ref,...x},x.ref,TQ,AQ,undefined,'doctrines'));tqAbrogation.abTable.forEach(x=>add(out,{title:x.ex,...x},x.ex,TQ,AQ,undefined,'doctrines'));tqAbrogation.abTypes.forEach(x=>add(out,{title:x[0],t:x},x[0],TQ,AQ,undefined,'doctrines'));tqAbrogation.abViews.forEach(x=>add(out,{title:x[0],t:x},x[0],TQ,AQ,undefined,'doctrines'));tqAbrogation.abPressure.forEach(x=>add(out,x,'Abrogation: the pressure on the Qur’an',TQ,AQ,undefined,'doctrines'));tqAbrogation.doctrines2.forEach(x=>add(out,x,x.topic,TQ,AQ,undefined,'doctrines'));
tqDoctrine.doctrines.forEach(x=>add(out,x,x.topic,TQ,AQ,undefined,'doctrines'));tqDoctrine.qOnScripture.forEach(x=>add(out,{title:x.ref,...x},x.ref,TQ,AQ,undefined,'qscripture'));tqDoctrine.qAccuse.forEach(x=>add(out,{title:x[0],t:x},x[0],TQ,AQ,undefined,'qscripture'));add(out,{title:'How Muslim scholars read “distortion”',t:tqDoctrine.qMuslim},'How Muslim scholars read “distortion”',TQ,AQ,undefined,'qscripture');add(out,{title:'The pressure of these verses',t:tqDoctrine.qPressure},'The pressure of these verses',TQ,AQ,undefined,'qscripture');
tqContradictions.contradictions.forEach(c=>add(out,c,c.title,TQ,AQ,undefined,'accounts',c.acct,c.title));}
walk(out,quranComparisons as never,'torahQuran',A(1));
(muhammadQuran as unknown[]).forEach((x,i)=>add(out,x,'Muhammad study '+(i+1),'muhammadQuran',A(1)));
walk(out,manuscriptData as never,'manuscriptCriticism',A(2));walk(out,textualPositions as never,'textualCriticism',A(2));walk(out,understandingTextData as never,'understandingText',A(2));
(textualCriticism as unknown[]).forEach((x,i)=>add(out,x,'Textual study '+(i+1),'textualCriticism',A(2)));
walk(out,logicData as never,'logicArgumentation',A(5));walk(out,logicLabData as never,'logicArgumentation',A(5));
(apologeticsFramework as unknown as {id:string}[]).forEach((x,i)=>add(out,x,'Framework '+(i+1),'muhammadQuran',A(1),undefined,undefined,x.id,'\u0000'));
walk(out,worldviews as never,'worldviews',A(5));
(wordFaith as unknown[]).forEach((x,i)=>add(out,x,'Word of Faith '+(i+1),'wordFaith',A(6)));
allOT.forEach(r=>add(out,{title:r.topic,kind:r.kind,area:r.area,teaching:r.teaching,cites:r.cites,scripture:r.scripture,response:r.response,note:r.note},r.topic,r.trad==='rc'?'catholic':r.trad,r.trad==='rc'?A(3):r.trad==='lds'?A(4):A(4)));
walk(out,confessionsMod as never,'confessions',A(0));
(c1689.chapters as {n:number;title:string;paras:unknown[]}[]).forEach(ch=>ch.paras.forEach((para,i)=>{const parts:string[]=[];strs(para,parts);const x=clean(parts.join(' '));if(x.length<12)return;const pk=ch.n+'.'+((para as {n?:number}).n??(i+1));const t='1689 '+pk+' '+ch.title;out.push({t,x,a:A(0),p:'confession1689',l:(t+' '+x).toLowerCase(),tab:'para',key:pk})}));
[...trackALessons,...trackBLessons,...trackCLessons,...courseLessons].forEach(l=>{add(out,{t:l.title,p:l.passage.line,f:l.facts.map(f=>f.x),r:l.refs.map(r=>r.r+' '+r.what),q:l.qs.map(q=>q.q+' '+q.a)},(l.id.startsWith('a-')?'Study course Track A lesson ':l.id.startsWith('b-')?'Study course Track B lesson ':l.id.startsWith('c-')?'Study course Track C lesson ':'Study course lesson ')+l.n+': '+l.title,'curriculum',A(1),undefined,undefined,l.id,l.title)});(shiaSunniData.outline as unknown[]).forEach((x,i)=>add(out,x,'Sunni and Shia '+(i+1),'shiaSunni',A(1)));(shiaSunniData.imamate as unknown[]).forEach((x,i)=>add(out,x,'The imamate '+(i+1),'shiaSunni',A(1)));(shiaSunniData.ghadir as unknown[]).forEach((x,i)=>add(out,x,'Ghadīr Khumm '+(i+1),'shiaSunni',A(1)));(shiaSunniData.verses as unknown[]).forEach((x,i)=>add(out,x,'Disputed verse '+(i+1),'shiaSunni',A(1)));(shiaSunniData.sources as unknown[]).forEach((x,i)=>add(out,x,'Saqīfa sources '+(i+1),'shiaSunni',A(1)));(shiaSunniData.reply as unknown[]).forEach((x,i)=>add(out,x,'Sunni and Shia response '+(i+1),'shiaSunni',A(1)));(historyData.councils as unknown[]).forEach((x,i)=>add(out,x,'Council '+(i+1),'churchHistory',A(0)));(historyData.events as unknown[]).forEach((x,i)=>add(out,x,'Heresy '+(i+1),'churchHistory',A(0)));(historyData.baptist as unknown[]).forEach((x,i)=>add(out,x,'Baptist history '+(i+1),'baptistLine',A(0)));(hinduData.texts as unknown[]).forEach((x,i)=>add(out,x,'Hinduism texts '+(i+1),'hinduTexts',A(0)));(hinduData.schools as unknown[]).forEach((x,i)=>add(out,x,'Hinduism schools '+(i+1),'hinduSchools',A(0)));(hinduData.doctrines as unknown[]).forEach((x,i)=>add(out,x,'Hindu doctrine '+(i+1),'hinduSchools',A(0)));(hinduData.bhakti as unknown[]).forEach((x,i)=>add(out,x,'Bhakti '+(i+1),'hinduBhakti',A(0)));(hinduData.primary as unknown[]).forEach((x,i)=>add(out,x,'Hindu primary text '+(i+1),'hinduTexts',A(0)));(hinduData.practices as unknown[]).forEach((x,i)=>add(out,x,'Hindu practice '+(i+1),'hinduPractice',A(0)));(hinduData.critique as unknown[]).forEach((x,i)=>add(out,x,'Hinduism response '+(i+1),'hinduResponse',A(0)));
iAmSearch.parts.forEach(p=>add(out,{title:'Jesus’ “I am” statements: '+p.title,sub:p.sub,body:p.body,rows:(p.rows||[]).map(r=>r.say+' '+r.ref+' '+r.ot),k:'ego eimi I AM Exodus 3:14 Septuagint'},p.title,'iAm',A(10),undefined,'study',p.id));iAmSearch.lxx.forEach(r=>add(out,{title:'“I am” in the Septuagint: '+r.ref,g:r.greek,h:r.hebrew,n:r.note,k:'ego eimi I AM Septuagint LXX ani hu'},r.ref,'iAm',A(10),undefined,'lxx'));iAmSearch.objections.forEach(o=>add(out,{title:'“I am” objection: '+o.claim,a:o.answer},o.claim,'iAm',A(10),undefined,'objections'));
ntMethodSearch.parts.forEach(p=>add(out,{title:'NT textual criticism: '+p.title,sub:p.sub,body:[...p.body,p.differ],k:'textual criticism lectio brevior difficilior Byzantine Alexandrian Western text-type external internal evidence manuscripts papyri majuscule minuscule lectionary'},p.title,'ntMethod',A(2),undefined,'study',p.id));ntMethodSearch.views.forEach(v=>add(out,{title:'NT text viewpoint: '+v.name,a:v.text+' '+v.for_+' '+v.against,k:'critical text Majority Text Textus Receptus Confessional Text'},v.name,'ntMethod',A(2),undefined,'views'));ntMethodSearch.variants.forEach(v=>add(out,{title:'NT variant: '+v[0],a:v[1]},v[0],'ntMethod',A(2),undefined,'variants'));
synopticSearch.dataItems.forEach(v=>add(out,{title:'Synoptic data: '+v.t,a:v.body.join(' ')+' '+(v.note||''),k:'Synoptic Problem Q source Two-Source Hypothesis Farrer Griesbach Markan priority Matthew Mark Luke double tradition Kloppenborg Goodacre Q Gospel sayings gospel'},v.t,'synopticQ',A(2),undefined,'data'));
synopticSearch.solutionItems.forEach(v=>add(out,{title:'Synoptic solution: '+v.t,a:v.body.join(' ')+' '+(v.note||''),k:'Synoptic Problem Q source Two-Source Hypothesis Farrer Griesbach Markan priority Matthew Mark Luke double tradition Kloppenborg Goodacre Q Gospel sayings gospel'},v.t,'synopticQ',A(2),undefined,'solutions'));
synopticSearch.forItems.forEach(v=>add(out,{title:'Case for Q: '+v.t,a:v.body.join(' ')+' '+(v.note||''),k:'Synoptic Problem Q source Two-Source Hypothesis Farrer Griesbach Markan priority Matthew Mark Luke double tradition Kloppenborg Goodacre Q Gospel sayings gospel'},v.t,'synopticQ',A(2),undefined,'for'));
synopticSearch.againstItems.forEach(v=>add(out,{title:'Case against Q: '+v.t,a:v.body.join(' ')+' '+(v.note||''),k:'Synoptic Problem Q source Two-Source Hypothesis Farrer Griesbach Markan priority Matthew Mark Luke double tradition Kloppenborg Goodacre Q Gospel sayings gospel'},v.t,'synopticQ',A(2),undefined,'against'));
synopticSearch.gospelItems.forEach(v=>add(out,{title:'Q Gospel claim: '+v.t,a:v.body.join(' ')+' '+(v.note||''),k:'Synoptic Problem Q source Two-Source Hypothesis Farrer Griesbach Markan priority Matthew Mark Luke double tradition Kloppenborg Goodacre Q Gospel sayings gospel'},v.t,'synopticQ',A(2),undefined,'gospel'));
synopticSearch.reformedItems.forEach(v=>add(out,{title:'Synoptic: Reformed view: '+v.t,a:v.body.join(' ')+' '+(v.note||''),k:'Synoptic Problem Q source Two-Source Hypothesis Farrer Griesbach Markan priority Matthew Mark Luke double tradition Kloppenborg Goodacre Q Gospel sayings gospel'},v.t,'synopticQ',A(2),undefined,'reformed'));
synopticSearch.q1149Items.forEach(v=>add(out,{title:'Q 11:49: '+v.t,a:v.body.join(' ')+' '+(v.note||''),k:'Synoptic Problem Q source Luke 11:49 Matthew 23:34 Wisdom of God said Wisdom Christology'},v.t,'synopticQ',A(2),undefined,'q1149'));
synopticSearch.qPassages.forEach(v=>add(out,{title:'Q passage: '+v.t,a:v.luke+' '+v.matt+' '+v.note,k:'Synoptic Problem Q source double tradition passages Luke Matthew parallel what does Q mean Quelle'},v.t,'synopticQ',A(2),undefined,'passages'));
synopticSearch.sources.forEach(v=>add(out,{title:'Synoptic/Q source: '+v.t,a:v.r},v.t,'synopticQ',A(2),undefined,'sources'));
sonOfManSearch.groups.forEach(g=>g.sayings.forEach(x=>add(out,{title:'Son of Man: '+x.ref+' ('+g.name+')',a:g.line+' '+x.note+' '+(x.gr||''),k:'son of man Daniel 7 Ancient of Days clouds Jesus title messiah'},x.ref,'sonOfMan',A(10),undefined,'sayings')));sonOfManSearch.otParts.forEach(p=>add(out,{title:'Son of Man, Old Testament: '+p.h,a:p.t+' '+p.gr,k:'son of man ben adam Ezekiel Psalm 8 Daniel 7 Aramaic'},p.h,'sonOfMan',A(10),undefined,'ot'));sonOfManSearch.debate.forEach(d=>add(out,{title:'Son of Man debate: '+d.h,a:d.a+' '+d.r,k:'Vermes Casey circumlocution idiom Similitudes of Enoch Old Greek Theodotion'},d.h,'sonOfMan',A(10),undefined,'debate'));raptureSearch.views.forEach(v=>add(out,{title:'Rapture timing: '+v.name,a:v.line+' '+v.authors+' '+v.case_+' '+v.hard,k:'rapture tribulation pretribulation midtribulation posttribulation pre-wrath prewrath Darby Scofield Daniel seventieth week Revelation 3:10'},v.name,'rapture',A(7),undefined,'views',v.id));raptureSearch.passages.forEach(p=>add(out,{title:'Rapture passage: '+p.ref,a:p.note+' '+(p.gr||'')},p.ref,'rapture',A(7),undefined,'passages'));[...raptureSearch.history,...raptureSearch.puritans].forEach((t,i)=>add(out,{title:'Rapture history and the Puritans '+(i+1),a:t},'Rapture history','rapture',A(7),undefined,i<raptureSearch.history.length?'history':'puritans'));
walk(out,primarySources as never,'sources',A(8),[],'primary');walk(out,publicLibrary as never,'publiclibrary',A(8));walk(out,rtsResources as never,'rts',A(8));
built=out;return out}
export async function loadInline():Promise<Entry[]>{const m=await import('./searchInline.json');const arr=(m.default||m) as {p:string;t:string;x:string}[];const base=buildStatic();const keys=base.map(e=>e.l);const AR:Record<string,number>={christologyIslam:1,trinity4171:1,quran:1,hadith:1,torahQuran:1,manuscriptCriticism:2,understandingText:2,textualCriticism:2,logicArgumentation:5,apologeticsFramework:5,muhammadQuran:1,wordFaith:6,sources:8,scripture:9,privacy:8,confessions:0};const out:Entry[]=[];for(const r of arr){const x=clean(r.x);if(x.length<25)continue;const probe=x.slice(0,70).toLowerCase();if(keys.some(k=>k.includes(probe)))continue;const t=clean(r.t||x.slice(0,60));out.push({t,x,a:A(AR[r.p]??9),p:r.p,l:(t+' '+x).toLowerCase()})}return out}
export async function loadQuran():Promise<Entry[]>{const r=await fetch('/corpus/pickthall.json');if(!r.ok)throw Error('HTTP '+r.status);const d=await r.json() as string[][];const out:Entry[]=[];d.forEach((s,i)=>s.forEach((v,j)=>{const t='Qur’an '+(i+1)+':'+(j+1)+' (Pickthall)';out.push({t,x:v,a:A(1),p:'quran',l:(t+' '+v).toLowerCase(),tab:'verse',key:(i+1)+':'+(j+1)})}));return out}
export async function loadBible():Promise<Entry[]>{const r=await fetch('/corpus/bsb.json');if(!r.ok)throw Error('HTTP '+r.status);const d=await r.json() as Record<string,string[][]>;const out:Entry[]=[];for(const b of Object.keys(d))d[b].forEach((ch,ci)=>ch.forEach((v,vi)=>{const t=b+' '+(ci+1)+':'+(vi+1)+' (BSB)';out.push({t,x:v,a:A(9),p:'bible',l:(t+' '+v).toLowerCase(),tab:'verse',key:b})}));return out}
export type Hit={e:Entry;score:number;part?:boolean;mo?:boolean};
export function fold(v:string){return v.normalize('NFD').replace(/[\u0300-\u036f\u02bf\u02be\u02bb\u02bc]/g,'').replace(/[’‘`]/g,"'")}
export function tokens(q:string){return fold(q.toLowerCase()).split(/[^\p{L}\p{N}’']+/u).filter(w=>w.length>1||/\d/.test(w))}
const STOP=new Set(['the','of','to','in','on','and','or','is','are','was','does','do','did','can','how','what','why','who','where','when','which','it','for','with','about','be','that','this','an']);
const QU=['quran','qur’an',"qur'an",'koran'];
const SYN:Record<string,string[]>={allah:['allah','god'],god:['god','allah'],quran:QU,'qur’an':QU,"qur'an":QU,koran:QU,muhammad:['muhammad','mohammed','muhammed'],mohammed:['muhammad','mohammed'],muhammed:['muhammad','muhammed'],jesus:['jesus','isa','ʿisa','christ'],christ:['christ','jesus'],hadith:['hadith','hadīth','hadiths'],trinity:['trinity','trinitarian'],mormon:['mormon','latter-day','lds'],lds:['lds','latter-day','mormon'],witnesses:['witnesses','watchtower','jw'],jw:['jw','witnesses','watchtower'],catholic:['catholic','rome','roman'],justification:['justification','justified','justify'],bible:['bible','scripture','biblical'],scripture:['scripture','bible'],sin:['sin','sinner','sinners','sins'],abrogation:['abrogat','naskh'],naskh:['naskh','abrogat'],abrogated:['abrogat','naskh'],corruption:['corrupt','tahrif','tahrīf'],tahrif:['tahrif','tahrīf','corrupt'],'eternal':['eternal','everlasting'],security:['security','perseverance','assurance'],assurance:['assurance','security'],hell:['hell','gehenna','jahannam'],paradise:['paradise','heaven','jannah'],prophet:['prophet','prophets','nabi','rasul']};
const SYNF:Record<string,string[]>={};for(const k of Object.keys(SYN)){const fk=fold(k);SYNF[fk]=[...(SYNF[fk]||[]),...SYN[k].map(fold)]}
function alts(w:string):string[]{const s=new Set<string>([w]);(SYNF[w]||[]).forEach(x=>s.add(x));if(w.length>3&&w.endsWith('s'))s.add(w.slice(0,-1));if(w.length>5&&w.endsWith('ing'))s.add(w.slice(0,-3));if(w.length>4&&w.endsWith('ed'))s.add(w.slice(0,-2));return [...s]}
function runOne(all:Entry[],q:string,area:string):Hit[]{const raw=tokens(q);if(!raw.length)return[];const core=raw.filter(w=>!STOP.has(w));const groups=(core.length?core:raw).map(alts);const phrase=fold(q.trim().toLowerCase());const full:Hit[]=[],part:Hit[]=[];const need=groups.length>=3?Math.ceil(groups.length*0.6):groups.length>=2?1:groups.length;for(const e of all){if(area!=='All'&&e.a!==area)continue;const tl=(e.f2??=fold(e.t.toLowerCase()));const el=(e.f??=fold(e.l));let m=0,sc=0,th=false,ws=0;for(const g of groups){let at=-1,v='';let mid=true;for(const a of g){let k=el.indexOf(a),w=-1;for(let q2=k;q2>=0;q2=el.indexOf(a,q2+1)){if(q2===0||!/[\p{L}\p{N}]/u.test(el[q2-1])){w=q2;break}}const kk=w>=0?w:k;if(kk>=0&&(at<0||(w>=0&&mid)||(w>=0===!mid&&kk<at))){at=kk;v=a;mid=w<0}}if(at<0)continue;m++;if(mid){sc+=0.3;continue}ws++;if(tl.includes(v))th=true;sc+=tl.includes(v)?10:1;if(v.length>3&&(tl.startsWith(v)||tl.includes(' '+v)||tl.includes('('+v)))sc+=15;let n=0,p=at;while(p>=0&&n<5){n++;p=el.indexOf(v,p+v.length)}sc+=n}if(m<need)continue;if(m===groups.length){if(groups.length>1){if(tl.includes(phrase))sc+=20;else if(el.includes(phrase))sc+=8}sc-=Math.min(e.x.length,3000)/3000;full.push({e,score:sc,mo:ws===0})}else if(th){part.push({e,score:sc*0.2-Math.min(e.x.length,3000)/3000,part:true})}}if(full.some(h=>!h.mo)){for(let i=full.length-1;i>=0;i--)if(full[i].mo)full.splice(i,1)}full.sort((a,b)=>b.score-a.score);if(full.length>=10||groups.length<2)return full;part.sort((a,b)=>b.score-a.score);return [...full,...part.slice(0,60)]}
type PG={h:string[];r?:string[]};
const PHR:PG[]=[
{h:['sola fide'],r:['justification by faith alone','faith alone','justified by faith']},
{h:['sola scriptura'],r:['scripture alone','scripture only']},
{h:['sola gratia'],r:['grace alone']},
{h:['solus christus'],r:['christ alone']},
{h:['soli deo gloria'],r:['glory to god alone']},
{h:['pactum salutis'],r:['covenant of redemption','counsel of peace']},
{h:['ordo salutis'],r:['order of salvation','application of redemption']},
{h:['historia salutis'],r:['history of redemption','redemptive history']},
{h:['covenant of works'],r:['covenant of life','adamic covenant']},
{h:['covenant of grace'],r:['gracious covenant']},
{h:['protoevangelium'],r:['first gospel','seed of the woman']},
{h:['total depravity','total inability','original sin'],r:['depravity','fallen nature']},
{h:['unconditional election','predestination','foreordination','election']},
{h:['limited atonement','particular redemption','definite atonement']},
{h:['irresistible grace','effectual calling','effectual grace']},
{h:['perseverance of the saints','preservation of the saints','eternal security']},
{h:['tulip','five points of calvinism','doctrines of grace']},
{h:['supralapsarian','infralapsarian','lapsarian','decree order']},
{h:['mortification'],r:['putting to death sin']},
{h:['vivification'],r:['made alive','quickening']},
{h:['sanctification'],r:['holiness','progressive sanctification']},
{h:['christus victor'],r:['victory of christ',"christ's triumph"]},
{h:['penal substitution','substitutionary atonement','propitiation']},
{h:['amillennial','postmillennial','premillennial','amillennialism','postmillennialism','premillennialism'],r:['millennium','thousand years','revelation 20']},
{h:['inaugurated eschatology'],r:['already and not yet','inaugurated']},
{h:['dispensationalism','dispensational','pretribulation']},
{h:['noahic','covenant with noah']},
{h:['davidic','covenant with david']},
{h:['typology'],r:['type and antitype','shadow and fulfillment']},
{h:['perichoresis'],r:['mutual indwelling','coinherence']},
{h:['concurrence','divine concurrence'],r:['providence']}];
const wb=(t:string)=>new RegExp('(^|[^\\p{L}\\p{N}])'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^\\p{L}\\p{N}])','u');
const PHF=PHR.map(g=>({h:g.h.map(fold),r:(g.r||[]).map(fold)})).map(g=>({...g,hr:[...g.h,...g.r].map(t=>[t,wb(t)] as [string,RegExp])}));
export function expandQuery(q:string){const fq=fold(q.toLowerCase()).trim();const out=new Set<string>();for(const g of PHF){for(const [t,re] of g.hr){if(!re.test(fq))continue;const isHead=g.h.includes(t);const targets=isHead?[...g.h,...g.r]:g.h;for(const u of targets)if(u!==t)out.add(fq.replace(re,(_m,a,b)=>a+u+b))}}out.delete(fq);return [...out].slice(0,8)}
export function run(all:Entry[],q:string,area:string):Hit[]{const base=runOne(all,q,area);const ex=expandQuery(q);if(!ex.length)return base;const best=new Map<Entry,Hit>();for(const h of base)best.set(h.e,h);for(const x of ex){for(const h of runOne(all,x,area)){const sc=h.score*0.85;const o=best.get(h.e);if(!o||(o.part&&!h.part)||(o.part===h.part&&sc>o.score))best.set(h.e,{...h,score:sc})}}const full:Hit[]=[],part:Hit[]=[];for(const h of best.values())(h.part?part:full).push(h);full.sort((a,b)=>b.score-a.score);part.sort((a,b)=>b.score-a.score);return [...full,...part.slice(0,60)]}
export function snippet(e:Entry,q:string){const toks=tokens(q);const xl=e.x.toLowerCase();let at=-1;for(const w of toks){const i=xl.indexOf(w);if(i>=0&&(at<0||i<at))at=i}if(at<0)return e.x.slice(0,170);const s=Math.max(0,at-60);return (s>0?'…':'')+e.x.slice(s,s+190)+(s+190<e.x.length?'…':'')}

// ---- Typo tolerance and "Did you mean" (3.138) ----
type Vocab={words:string[];freq:Map<string,number>;n:number};
let vocabCache:Vocab|null=null;
function getVocab(all:Entry[]):Vocab{
if(vocabCache&&vocabCache.n===all.length)return vocabCache;
const freq=new Map<string,number>();
for(const e of all){const el=(e.f??=fold(e.l));for(const w of el.split(/[^\p{L}\p{N}']+/u)){if(w.length<4||w.length>24||/\d/.test(w))continue;freq.set(w,(freq.get(w)||0)+1)}}
const words=[...freq.keys()].sort();
vocabCache={words,freq,n:all.length};return vocabCache}
function hasPrefix(words:string[],p:string){let lo=0,hi=words.length;while(lo<hi){const m=(lo+hi)>>1;if(words[m]<p)lo=m+1;else hi=m}return lo<words.length&&words[lo].startsWith(p)}
function osa(a:string,b:string,max:number){
if(Math.abs(a.length-b.length)>max)return max+1;
const n=a.length,m=b.length;let p2:number[]=[],p1:number[]=[],c:number[]=[];
for(let j=0;j<=m;j++)p1[j]=j;
for(let i=1;i<=n;i++){c=[i];let best=i;for(let j=1;j<=m;j++){const cost=a[i-1]===b[j-1]?0:1;let v=Math.min(p1[j]+1,c[j-1]+1,p1[j-1]+cost);if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+1);c[j]=v;if(v<best)best=v}if(best>max)return max+1;p2=p1;p1=c}
return p1[m]}
function fixWord(v:Vocab,w:string):string|null{
if(w.length<4||/\d/.test(w)||STOP.has(w))return null;
if(v.freq.has(w)||hasPrefix(v.words,w))return null;
const max=w.length>=7?2:1;let best:string|null=null,bd=99,bf=0;
for(const c of v.words){if(Math.abs(c.length-w.length)>max)continue;const d=osa(w,c,max);if(d>max)continue;const f=v.freq.get(c)||0;if(d<bd||(d===bd&&f>bf)){best=c;bd=d;bf=f}}
return best}
export function didYouMean(all:Entry[],q:string):string|null{
const toks=tokens(q);if(!toks.length)return null;
const v=getVocab(all);let changed=false;
const out=toks.map(w=>{const f=fixWord(v,w);if(f){changed=true;return f}return w});
return changed?out.join(' '):null}
