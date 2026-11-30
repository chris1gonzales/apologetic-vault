import{useEffect,useRef,useState}from 'react';
import './searchclear.css';
// One shared "clear search" control for every search field in the app.
// Shows a clear button over the focused search field when it has text, and clears it on Escape.
// The value is cleared through the browser's own setter plus an input event, so the page's controlled state updates normally.
const SEL='.searchbar input, input[type="search"], input.pn-input[aria-label^="Search"]';
function eligible(el:Element|null):el is HTMLInputElement{return !!el&&el instanceof HTMLInputElement&&el.matches(SEL)&&!el.disabled&&!el.readOnly}
function clear(el:HTMLInputElement){const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value')?.set;set?.call(el,'');el.dispatchEvent(new Event('input',{bubbles:true}));el.focus()}
export default function SearchClear(){
 const[box,setBox]=useState<{top:number;left:number;h:number}|null>(null);const cur=useRef<HTMLInputElement|null>(null);const raf=useRef(0);
 const update=()=>{cancelAnimationFrame(raf.current);raf.current=requestAnimationFrame(()=>{const el=cur.current;if(!el||!document.contains(el)||!el.value){setBox(null);return}const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight){setBox(null);return}setBox({top:r.top,left:r.right-34,h:r.height})})};
 useEffect(()=>{
  const onFocus=(e:FocusEvent)=>{const t=e.target as Element;if(eligible(t)){cur.current=t;update()}};
  const onInput=(e:Event)=>{const t=e.target as Element;if(eligible(t)){cur.current=t;update()}};
  const onBlur=()=>{setTimeout(()=>{if(!(document.activeElement instanceof HTMLElement&&document.activeElement.classList.contains('sc-clear'))&&!eligible(document.activeElement)){cur.current=null;setBox(null)}},0)};
  const onKey=(e:KeyboardEvent)=>{const t=e.target as Element;if(e.key==='Escape'&&eligible(t)&&t.value){e.preventDefault();clear(t);update()}};
  const onHash=()=>{cur.current=null;setBox(null)};
  document.addEventListener('focusin',onFocus);document.addEventListener('input',onInput);document.addEventListener('focusout',onBlur);document.addEventListener('keydown',onKey);
  window.addEventListener('scroll',update,true);window.addEventListener('resize',update);window.addEventListener('hashchange',onHash);
  return()=>{document.removeEventListener('focusin',onFocus);document.removeEventListener('input',onInput);document.removeEventListener('focusout',onBlur);document.removeEventListener('keydown',onKey);window.removeEventListener('scroll',update,true);window.removeEventListener('resize',update);window.removeEventListener('hashchange',onHash);cancelAnimationFrame(raf.current)};
 },[]);
 if(!box)return null;
 return <button type="button" className="sc-clear" aria-label="Clear search" title="Clear search (Esc)" style={{top:box.top+(box.h-30)/2,left:box.left}} onMouseDown={e=>e.preventDefault()} onClick={()=>{if(cur.current){clear(cur.current);update()}}}>✕</button>}
