import {bibleHash,quranHash,openHash} from './inApp';
const BOOKS=['Genesis','Exodus','Leviticus','Numbers','Deuteronomy','Joshua','Judges','Ruth','1 Samuel','2 Samuel','1 Kings','2 Kings','1 Chronicles','2 Chronicles','Ezra','Nehemiah','Esther','Job','Psalms','Psalm','Proverbs','Ecclesiastes','Song of Solomon','Song of Songs','Isaiah','Jeremiah','Lamentations','Ezekiel','Daniel','Hosea','Joel','Amos','Obadiah','Jonah','Micah','Nahum','Habakkuk','Zephaniah','Haggai','Zechariah','Malachi','Matthew','Mark','Luke','John','Acts','Romans','1 Corinthians','2 Corinthians','Galatians','Ephesians','Philippians','Colossians','1 Thessalonians','2 Thessalonians','1 Timothy','2 Timothy','Titus','Philemon','Hebrews','James','1 Peter','2 Peter','1 John','2 John','3 John','Jude','Revelation'];
const ONE=['Obadiah','Philemon','2 John','3 John','Jude'];
export function bibleHubUrl(ref:string):string|null{
const book=BOOKS.filter(b=>ref.startsWith(b+' ')).sort((a,b)=>b.length-a.length)[0];if(!book)return null;
const m=ref.slice(book.length+1).match(/^(\d+)(?::(\d+))?/);if(!m)return null;
let slug=book.toLowerCase().replace(/ /g,'_');if(slug==='psalm')slug='psalms';if(slug==='song_of_songs')slug='song_of_solomon';
let ch=m[1],v=m[2];if(ONE.includes(book)&&!v){v=ch;ch='1'}
return 'https://biblehub.com/nasb/'+slug+'/'+ch+(v?'-'+v:'')+'.htm'}
export function bibleRefHash(ref:string):string|null{
const book=BOOKS.filter(b=>ref.startsWith(b+' ')).sort((a,b)=>b.length-a.length)[0];if(!book)return null;
const m=ref.slice(book.length+1).match(/^(\d+)(?::(\d+))?/);if(!m)return null;
let ch=+m[1],v=m[2]?+m[2]:undefined;if(ONE.includes(book)&&v===undefined){v=ch;ch=1}
return bibleHash(book,ch,v)}
export function Ref({r,ext=true}:{r:string;ext?:boolean}){const u=bibleHubUrl(r),h=bibleRefHash(r);if(!u||!h)return <>{r}</>;
return <><a href={h} title="Open in the Bible reader (BSB, stored on this device)" onClick={e=>{e.preventDefault();e.stopPropagation();openHash(h)}} style={{color:'inherit',textDecoration:'underline dotted',textUnderlineOffset:3}}>{r}</a>{ext&&<a href={u} target="_blank" rel="noopener noreferrer" title="Open in the NASB on Bible Hub (internet required)" onClick={e=>e.stopPropagation()} style={{fontSize:'.75em',marginLeft:3,opacity:.75}}>NASB↗</a>}</>}

export function RefLink({r,label}:{r:string;label?:string}){const u=bibleHubUrl(r),h=bibleRefHash(r);if(!u||!h)return <>{label||r}</>;
return <span className="ref-link"><a href={h} title="Open in the Bible reader (BSB, stored on this device)" onClick={e=>{e.preventDefault();e.stopPropagation();openHash(h)}}>{label||r}</a> <a href={u} target="_blank" rel="noopener noreferrer" title="Open in the NASB on Bible Hub (internet required)" onClick={e=>e.stopPropagation()} style={{fontSize:'.75em',opacity:.75}}>NASB↗</a></span>}

/** Reference lines such as "Ephesians 2:19–22; 3:4–5; Qur’an 5:72": each reference becomes an in-app link; the book carries forward; other text stays plain. */
export function RefsText({t}:{t:string}){
const books=[...BOOKS].sort((a,b)=>b.length-a.length).map(b=>b.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
const bibleRe=new RegExp('^('+books+')\\s+(\\d+)(?::(\\d+))?(?:[–-]\\d+(?::\\d+)?)?');
const bareRe=/^(\d+):(\d+)(?:[–-]\d+(?::\d+)?)?/;const quranRe=/^(?:Qur[’']an|Q)\s+(\d+):(\d+)(?:[–-]\d+)?/;
let last:{k:'b';book:string}|{k:'q'}|null=null;
const out=t.split(';').map((seg,i)=>{
const lead=seg.match(/^\s*/)![0],body=seg.slice(lead.length);let m:RegExpMatchArray|null;let node:any=body;
if((m=body.match(bibleRe))){last={k:'b',book:m[1]};node=<><RefLink r={m[0]}/>{body.slice(m[0].length)}</>}
else if((m=body.match(quranRe))){last={k:'q'};const h=quranHash(+m[1],+m[2]);node=<><a href={h} title="Open in the Qur’an Reader" onClick={e=>{e.preventDefault();e.stopPropagation();openHash(h)}}>{m[0]}</a> <a href={'https://quran.com/'+m[1]+':'+m[2]} target="_blank" rel="noopener noreferrer" title="Open on Quran.com (internet required)" style={{fontSize:'.75em',opacity:.75}}>Quran.com↗</a>{body.slice(m[0].length)}</>}
else if(last&&(m=body.match(bareRe))){
 if(last.k==='b'){node=<><RefLink r={last.book+' '+m[0]} label={m[0]}/>{body.slice(m[0].length)}</>}
 else{const h=quranHash(+m[1],+m[2]);node=<><a href={h} onClick={e=>{e.preventDefault();e.stopPropagation();openHash(h)}}>{m[0]}</a>{body.slice(m[0].length)}</>}}
return <span key={i}>{i>0?';':''}{lead}{node}</span>});
return <>{out}</>}
