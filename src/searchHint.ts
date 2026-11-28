// One-shot hand-off from a search result to the page it opens (selected item, query, surah).
export type Hint={page:string;key?:string;q?:string;surah?:string};
let h:Hint|null=null;
export const setHint=(x:Hint|null)=>{h=x};
export const takeHint=(page:string):Hint|null=>{if(h&&h.page===page){const r=h;h=null;return r}return null};
export const takeKey=(page:string)=>takeHint(page)?.key;
