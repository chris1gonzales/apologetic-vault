import type{Conv}from './conversationTypes';
import{S}from './conversationSources';
// Determinism: 2 branching conversations (v3.64). Original scripts.
export const determinismConvs:Conv[]=[
{id:"cv-det-01",ism:"determinism",title:"“Everything is caused, so there is no free will”",persona:"Science student",level:1,
opener:"A science student says every event has a prior cause, so free will is an illusion and nobody is truly responsible.",
turns:[
{say:"Every event is caused by earlier events and the laws of nature. So free will is an illusion, right?",
 a:{t:"That’s a serious argument, and thoughtful people hold it. I’d like to ask what you mean by free will and by determinism, because the answer depends on that. Do you mean the laws fix everything that happens next?",f:"You took it seriously and asked for definitions. The Stanford entry defines determinism through law and world-state."},
 b:{t:"Science doesn’t say that.",f:"Not so simple; the Stanford entry says it is unsettled.",push:"Isn’t that what physics says?"},
 c:{t:"God gave us free will, end of story.",f:"A slogan.",push:"That doesn’t answer me."},
 fix:{t:"Let me start again: what do you mean by free will, and do you mean the laws fix everything that happens next?",f:"A better start."}},
{say:"Yes, the laws plus the starting conditions fix everything.",
 a:{t:"Then I’d say that’s an open question and not a proven fact. The Stanford entry says physics doesn’t settle it: quantum mechanics is contested, and the entry says there’s no agreement on whether determinism is even knowable. I’d add that many philosophers hold that determinism and responsibility can go together, which is called compatibilism. So even if the laws fix everything, it doesn’t follow that choices don’t matter.",f:"Accurate: you did not claim science disproved determinism, and you used the source’s statement of the open question and the compatibilist tradition."},
 b:{t:"Quantum mechanics disproves determinism.",f:"Overclaims; some interpretations are deterministic.",push:"Which ones?"},
 c:{t:"Science is limited.",f:"Vague.",push:"So?"},
 fix:{t:"I overstated. The entry says quantum mechanics is contested and that determinism isn’t settled either way.",f:"An honest correction."}},
{say:"Fine, but if everything is fixed, how can anyone be blamed for anything?",
 a:{t:"That’s the real question. I’d say even deterministic theories keep a difference between acting freely and being forced. Scripture holds people responsible for what they do, and also says God works through human choices (Genesis 50:20). I can’t offer a full theory that satisfies everyone, but I’d ask how you yourself deal with blame and thanks in daily life.",f:"Honest, anchored in Scripture, and returns the question to him."},
 b:{t:"Because we have a soul.",f:"A slogan.",push:"That doesn’t explain it."},
 c:{t:"Blame is natural.",f:"Dodges.",push:"Explain."},
 fix:{t:"I don’t have a full theory. I know Scripture holds us responsible and I’d like to hear how you handle blame in daily life.",f:"An honest restatement."}}
],
ending:{strong:"He agreed that determinism wasn’t proven and wanted to talk about responsibility further.",repaired:"You recovered and he kept going.",closed:"He felt brushed off."},
debrief:["Ask what is meant by determinism and by free will.","The Stanford entry says determinism is not settled in physics and may not be knowable; don’t say science has shown it false.","Compatibilism is a long-standing view; say so.","Scripture holds people responsible and says God works through their choices (Genesis 50:20); admit you do not have a complete theory."],
scripture:["Genesis 50:20","Acts 2:23","Proverbs 16:9"],study:"ism-determinism",sources:[S.sepDeterminism]},

{id:"cv-det-02",ism:"determinism",title:"“Isn’t predestination just fate?”",persona:"Friend from church",level:2,
opener:"A friend from another church says that believing God has decreed everything is the same as believing in fate, and makes prayer and effort pointless.",
turns:[
{say:"If God decided everything ahead of time, that’s just fate. Why pray or try at all?",
 a:{t:"I see why it sounds like that. I’d like to separate fate from what the Bible says about God’s plan. The Stanford entry describes fatalism as events destined whatever we do. Scripture says God’s plan works through what we do, including prayer. Could we look at a passage together?",f:"You separated fate from God’s plan and offered Scripture. The Stanford entry’s distinction is used correctly."},
 b:{t:"Yes, it’s fate, but it’s good.",f:"Concedes the wrong word.",push:"So you agree."},
 c:{t:"You don’t understand theology.",f:"A put-down.",push:"I understand fine."},
 fix:{t:"I should explain, not dismiss. I think there’s a difference between fate and God’s plan, and I’d like to show you from Scripture.",f:"A kinder reply."}},
{say:"Show me. How is it different?",
 a:{t:"In Genesis 50:20 Joseph says his brothers meant evil but God meant it for good: both are real. In Acts 2:23 Jesus was delivered up by God’s plan and killed by lawless men, and the men are held responsible. In Philippians 2:12–13 we are told to work out our salvation because God works in us. The Baptist Confession (3.1) says God ordained all things so that no violence is offered to the will of the creature, nor is the liberty or contingency of second causes taken away. It’s not a chain of natural causes; it’s the plan of a wise and good God who works through our choices.",f:"Scripture first, accurate, and the Confession (3.1, read) in its subordinate place."},
 b:{t:"It’s a mystery.",f:"Too quick.",push:"That’s a cop-out."},
 c:{t:"The Confession says so.",f:"Wrong order: Scripture first.",push:"I don’t follow the Confession."},
 fix:{t:"Scripture puts God’s plan and our responsibility together, as in Genesis 50:20 and Acts 2:23. I should have started there.",f:"The right order."}},
{say:"But how do both things work together? That still seems contradictory.",
 a:{t:"I’d say honestly that I can’t explain how the two fit, and Christians have explained it in different ways. I do think the Bible teaches both, and that both are true. It also tells us to pray and act, so I do both. If you’d like, I could show you where different traditions disagree.",f:"Humble, honest, and offers further help."},
 b:{t:"It’s not a contradiction.",f:"You answered without explaining.",push:"Why not?"},
 c:{t:"Don’t ask so many questions.",f:"Closes the door.",push:"I’m sincerely asking."},
 fix:{t:"I can’t fully explain how the two fit. I think the Bible teaches both, and I’m happy to show you how traditions differ.",f:"An honest restatement."}}
],
ending:{strong:"He saw that God’s plan and human responsibility sit together in Scripture and asked to read Acts 2 with you.",repaired:"You recovered and he kept asking.",closed:"He felt dismissed."},
debrief:["Separate fate (destined whatever we do) from God’s purposeful plan that works through our choices.","Scripture first: Genesis 50:20, Acts 2:23, Philippians 2:12–13; the Confession second, and verify its wording.","Be honest that you can’t fully explain how the two fit, and that Christians explain it in different ways.","Don’t put the question down as unsophisticated."],
scripture:["Genesis 50:20","Acts 2:23","Philippians 2:12–13"],study:"ism-determinism",sources:[S.sepDeterminism,S.lbc1689]}
];
