// In-app links: references open the app's own readers, with the outside site kept as a secondary link.
import books from './bibleBooks.json';
const NAMES:string[]=books.map(b=>b.name);
const ALIAS:Record<string,string>={Psalm:'Psalms','Song of Songs':'Song of Solomon'};
export const bibleBookName=(b:string)=>ALIAS[b]||b;
export function bibleHash(book:string,c:number,v?:number){return '#bibleReader?b='+encodeURIComponent(bibleBookName(book))+'&c='+c+(v?'&v='+v:'')}
export function quranHash(s:number,a?:number){return '#quranReader?s='+s+(a?'&a='+a:'')}
export function openHash(h:string){try{if(location.hash!==h)history.pushState(null,'',h);window.dispatchEvent(new PopStateEvent('popstate'))}catch{location.hash=h}}
export const isBook=(b:string)=>NAMES.includes(bibleBookName(b));
export function hashParams(page:string){const h=location.hash.slice(1);const i=h.indexOf('?');if((i<0?h:h.slice(0,i))!==page)return null;return new URLSearchParams(i<0?'':h.slice(i+1))}
