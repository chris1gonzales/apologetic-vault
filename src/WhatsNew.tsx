// Edit this list when a build adds content worth finding. Newest first; keep it to about six items.
type Go={page:string;title:string;tab?:string;key?:string;hd?:string};
type Item={title:string;where:string;since:string;go:Go};
const CARD='torahQuran';
export const whatsNew:Item[]=[
{title:'Islam on the street, five more: Torah and Gospel in the Qur’an, “king” vs “Pharaoh”, preservation, Muhammad foretold, the atonement',where:'Apologetics Simulator › Conversations › Islam',since:'3.75',go:{page:'simulator',title:'“Why did God need a son? Couldn’t he just forgive?”'}},
{title:'Islam on the street: five new practice conversations (deity of Christ, Trinity, prophet only, the cross, “corrupted Bible”)',where:'Apologetics Simulator › Conversations › Islam',since:'3.74',go:{page:'simulator',title:'“Jesus never said ‘I am God, worship me’”'}},
{title:'Q and the Synoptic Problem: key sources now read (Farrer, Kloppenborg 1978 and 2008, Singsa)',where:'Synoptic Problem & Q › Q 11:49 and Farrer hypothesis',since:'3.72',go:{page:'synopticQ',title:'Who is speaking: Wisdom or Jesus?'}},
{title:'“Rameses” in Genesis 47:11 and Exodus 1:11: a later name?',where:'Torah & Qur’anic accounts › Joseph in Egypt › contradiction card',since:'3.65',go:{page:CARD,title:'“Rameses” in Genesis 47:11 and Exodus 1:11: a later name?',tab:'accounts',key:'joseph',hd:'“Rameses” in Genesis 47:11 and Exodus 1:11: a later name?'}},
{title:'“The king”, not Pharaoh; and the price of Joseph',where:'Torah & Qur’anic accounts › Joseph in Egypt › contradiction card',since:'3.65',go:{page:CARD,title:'“The king”, not Pharaoh; and the price of Joseph',tab:'accounts',key:'joseph',hd:'“The king”, not Pharaoh; and the price of Joseph'}},
{title:'Egyptology and Exodus sources (Hoffmeier, Shaw & Nicholson, Bierbrier, Schipper)',where:'Sources › Primary sources',since:'3.65',go:{page:'sources',title:'Hoffmeier',tab:'primary'}}];
export default function WhatsNew({go}:{go:(g:Go)=>void}){
return <section className="whatsnew" aria-label="What’s new"><div className="section-heading"><div><span className="eyebrow">RECENTLY ADDED</span><h2>What’s new</h2></div></div><div className="wn-list">{whatsNew.map(i=><button key={i.title} className="wn-item" onClick={()=>go(i.go)}><strong>{i.title}</strong><span className="wn-where">{i.where} · since {i.since}</span></button>)}</div></section>}
