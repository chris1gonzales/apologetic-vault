import type{Conv}from './conversationTypes';
import{S}from './conversationSources';
// v3.104 (cv-tag-25 and 26 added). Original scripts built on Bahnsen, Always Ready chs. 14–18 (read in full), the Stein debate (read in full) and DeMar, Pushing the Antithesis (read in part; DeMar’s text, not Bahnsen’s).
// Paraphrased only. The speaker never claims ignorance of the sources; where something was not read, the line says what the scholars hold and offers to look further. Atheists are never said to be unable to reason.
export const tagConvs6:Conv[]=[
{id:"cv-tag-21",ism:"tag",title:"“Why do you call me a fool?”",persona:"Friend who read that presuppositionalists call unbelievers fools",level:3,
opener:"A friend says he has read that your kind of apologetics calls unbelievers fools, and he wants to know whether that is what you think of him.",
turns:[
{say:"Bahnsen’s followers say the Bible calls people like me a fool. Is that what you think of me?",
 a:{t:"No, and I’m glad you asked. The Bible’s word is about what a person does with what he knows, not about his intelligence. Bahnsen takes his method from Proverbs 26:4–5 and pairs it with gentleness in Always Ready, chapters 14 to 15, so I read it as a warning I need as much as you do. I think you’re clever and I enjoy talking with you. Can I tell you what I mean?",f:"You answered the charge honestly, separated the Bible’s word from an insult, and said it applies to you too (Romans 3:23). Bahnsen’s two-fold procedure is from Proverbs 26:4–5 (Always Ready, chs. 14–15, Checked)."},
 b:{t:"The Bible says what it says.",f:"True, but cold; he asked about you, not about the verse.",push:"So yes, you think I’m a fool."},
 c:{t:"Yes, you suppress the truth.",f:"Romans 1 is true but blunt as an opening line; it sounds like a verdict on him.",push:"Then there’s no point talking."},
 fix:{t:"I put that harshly. I don’t think you’re stupid. May I explain what I mean?",f:"A humble return."}},
{say:"All right. What do you mean, then?",
 a:{t:"Two things from Proverbs 26. One is not to adopt a starting point that leaves God out as though it were sound. The other is to take your starting point seriously for a while and see where it goes. I’d like to hear yours first, and then I’ll tell you mine plainly, which is Scripture. Then we can see which one makes sense of reasoning, science and right and wrong. If your view does that better, I want to know.",f:"You described the two-fold method without jargon (Always Ready, ch. 14, Checked) and kept it open and honest about your own starting point (1 Peter 3:15)."},
 b:{t:"I’ll prove your view collapses.",f:"A boast, and it prejudges the result.",push:"We’ll see about that."},
 c:{t:"Presupposition, antithesis, transcendental…",f:"Jargon he has not asked for.",push:"I don’t speak that language."},
 fix:{t:"Let me say it plainly: I’d like to compare how our views explain thinking and morals.",f:"A better start."}}
],
ending:{strong:"He did not agree, but said he had expected contempt and agreed to compare views.",repaired:"You recovered and he stayed willing.",closed:"He felt condemned and ended the talk."},
debrief:["Separate the Bible’s word ‘fool’ from an insult (Psalm 14:1; Proverbs 26:4–5). Bahnsen pairs the method with gentleness (Always Ready, chs. 14–15, Checked).","Say that you fall under the same verse (Romans 3:23; Ephesians 2:1–5).","Give the two parts of the method plainly: your account, then his view followed to its end.","Technique faults: a cold quotation, a verdict, jargon and boasting. Bahnsen’s chapter 18 summary uses the phrase ‘unconditional surrender’; don’t use it as an opener."],
scripture:["Proverbs 26:4–5","Psalm 14:1","1 Peter 3:15","Romans 3:23","2 Timothy 2:24–26"],study:"westminster",sources:[S.kjvText,S.bahnAR,S.demarPA]},

{id:"cv-tag-22",ism:"tag",title:"“You’re just arguing in a circle”",persona:"Philosophy major who knows the charge of circularity",level:3,
opener:"A philosophy major says your argument assumes the Bible to prove the Bible, and a circle proves nothing.",
turns:[
{say:"You start with Scripture and end with Scripture. That’s a circle. It proves nothing.",
 a:{t:"That’s the objection I most expect, and it deserves a real answer. Here is what I think. When the question is what your final standard is, you can’t appeal to a higher one without making it the final one. A rationalist defends reason with reason and an empiricist defends experience by experience. I’m saying openly that I start with God’s word. Bahnsen’s answer, in Always Ready chapter 17, is that this isn’t a flat circle, because the argument is that nothing else can make sense of reason, science and morals. Do you think your starting point escapes the problem?",f:"You granted what is true, named the same issue for the rival, and said where the real argument lies (Always Ready, ch. 17, Checked)."},
 b:{t:"Everyone reasons in circles, so mine is fine.",f:"This is the answer people expect, and it is not an answer; it excuses itself.",push:"That’s a dodge."},
 c:{t:"Circles aren’t fallacies.",f:"A flat claim that ignores a real philosophical dispute.",push:"Of course they are."},
 fix:{t:"I’d rather give the real answer: the argument is that other starting points can’t make sense of what they use.",f:"A fair correction."}},
{say:"Fine, but you can’t show that without already assuming your view.",
 a:{t:"I do assume it in the sense that I reason as a Christian, and I don’t pretend otherwise. But you can test any view from the inside, including mine. If yours can’t explain why logic holds everywhere or why the future is like the past, then it fails by your own standard. And if mine can’t, say so and show me where. Some Reformed thinkers, including John Frame, have pressed hard on how Van Til’s approach handles this, and I think it’s still a live discussion.",f:"You offered an internal critique that works in both directions, and you named Frame’s disagreement as open rather than hiding it."},
 b:{t:"You’re just not open to reason.",f:"An insult that dodges the point.",push:"I’m the one being reasonable."},
 c:{t:"God makes it plain, so you know.",f:"True of Romans 1, but it reads as a way to end the argument.",push:"So I can’t disagree?"},
 fix:{t:"I’m sorry. Let’s test both views from the inside.",f:"A good return."}}
],
ending:{strong:"He still thought the point was disputed, but said he had not heard a Christian grant that before.",repaired:"You recovered and he stayed willing.",closed:"He felt dismissed and left."},
debrief:["Grant the point: any ultimate standard is defended by appeal to itself in some way (Always Ready, ch. 17, Checked).","Ask how the rival defends his own final standard without the same move.","The real argument is the worldview comparison, not the circle: logic, uniformity, morals.","Say that Frame and others dispute parts of Van Til’s approach; it is an open question in the app."],
scripture:["Hebrews 6:13","Proverbs 26:4–5","Colossians 2:3"],study:"westminster",sources:[S.kjvText,S.bahnAR,S.bahnStein]},

{id:"cv-tag-23",ism:"tag",title:"“Everything is chance” or “everything is fixed”",persona:"Friend who swings between fatalism and ‘it’s all random’",level:3,
opener:"Your friend says that everything is just physics and nothing could be otherwise, and a minute later that life is all chance and there is no meaning.",
turns:[
{say:"It’s all just physics. Everything that happens had to happen. There is no free will and no point.",
 a:{t:"That’s a serious view and people do hold it. One question. If everything is fixed by physics, then your belief that it’s true was fixed too, and so was my disagreement. How do we tell a belief produced by good reasons from one that was simply produced? I’m not trying to catch you. Bahnsen asks this sort of question in Presuppositional Apologetics, chapter 3, where he describes how non-Christian views swing between determinism and chance.",f:"You took the position seriously and asked one question. Bahnsen’s paired contradictions (Presuppositional Apologetics, ch. 3, Checked)."},
 b:{t:"You’re contradicting yourself.",f:"A verdict without an explanation.",push:"Where?"},
 c:{t:"Then why bother arguing?",f:"A jab; he may say exactly that.",push:"Maybe I shouldn’t."},
 fix:{t:"I’d like to ask how a fixed world leaves room for reasons.",f:"A better question."}},
{say:"Okay, maybe not fixed. Maybe it’s random. Then there’s no pattern and we make our own meaning.",
 a:{t:"Then I’d ask the reverse question. If it is random, what makes science and ordinary reasoning work, since they depend on patterns? You’ve moved from one pole to the other, and each leaves out something you rely on. The Christian view is that God’s plan covers everything and that people still choose and reason, so order and freedom both make sense. How they fit together is a mystery the Bible does not explain, and I’ll say so honestly.",f:"You pointed out the swing without scorn, offered the Christian account and admitted the mystery (Ephesians 1:11; Proverbs 16:9; Acts 2:23)."},
 b:{t:"God has it all worked out.",f:"A true line used as an end to the talk.",push:"That’s not an answer."},
 c:{t:"You’re just confused.",f:"An insult.",push:"Thanks."},
 fix:{t:"I’m sorry. What I mean is that each view leaves out something we both use.",f:"A fair return."}}
],
ending:{strong:"He did not change his view, but said he had not noticed the swing and wanted to think about it.",repaired:"You recovered and he stayed willing.",closed:"He felt mocked and ended the talk."},
debrief:["Take each pole seriously and ask one question (Presuppositional Apologetics, ch. 3, Checked).","Show what each pole loses and the other pole it quietly uses.","Give the Christian account and admit the mystery of how God’s plan and human choice fit; don’t claim to solve it.","‘One and many’ is Van Til’s pattern; the app’s doctrine of God stays with 1689 ch. 2."],
scripture:["Ephesians 1:11","Proverbs 16:9","Acts 2:23","Isaiah 55:8–9"],study:"westminster",sources:[S.kjvText,S.bahnPA,S.demarPA]},

{id:"cv-tag-24",ism:"tag",title:"“We already agree on the facts, so where is the difference?”",persona:"Colleague who thinks facts settle everything",level:3,
opener:"A colleague says the two of you can look at the same facts and the facts will speak for themselves. He doesn’t see why worldviews come into it.",
turns:[
{say:"Facts are facts. Show me the facts and I’ll follow them. Why bring worldviews into it?",
 a:{t:"I agree that facts matter, and I want to look at them with you. My point is that facts need interpreting. The same bones or the same data can be read in different ways, depending on what we think the world is like. Bahnsen says in Always Ready that facts are necessary to the argument but not sufficient. So I’d like to ask what framework you use to read them, and I’ll tell you mine, which is the Bible.",f:"You welcomed the facts, said they need interpretation, and stated your own framework (Always Ready, chs. 17–18, Checked)."},
 b:{t:"There are no brute facts.",f:"A philosophical line he will find slippery.",push:"What does that mean?"},
 c:{t:"Your facts are just your opinion.",f:"An insult to his honesty.",push:"I’m being careful."},
 fix:{t:"I put that badly. I’d like to look at the facts with you and see how we each read them.",f:"A fair return."}},
{say:"But I just let the evidence lead where it goes.",
 a:{t:"That’s a good aim and I share it. I’d only ask what lets you trust that evidence will keep behaving, and what makes your reasoning from it reliable. I believe the answer is a faithful God who made an orderly world and made us in his image (Genesis 8:22; Genesis 1:27). If you have another answer, I’d like to hear it. I’m not saying you can’t reason; clearly you can. I’m asking what accounts for it.",f:"You granted his aim, asked what accounts for reliability, gave your reason and said that he can reason."},
 b:{t:"Only the Bible has the right framework.",f:"A bare claim.",push:"That’s circular."},
 c:{t:"You can’t be neutral.",f:"True but a slogan here.",push:"I’m trying to be fair."},
 fix:{t:"Let me ask it differently: what do you rely on when you trust the evidence?",f:"A better question."}}
],
ending:{strong:"He granted that he had not asked what grounds his trust in evidence and wanted to talk about it.",repaired:"You recovered and he stayed willing.",closed:"He felt accused and changed the subject."},
debrief:["Welcome the facts and the aim of following them.","Say that facts need interpreting by a framework and name yours (Always Ready, chs. 17–18, Checked).","Grant that he can reason; ask what accounts for it.","Common ground and neutral ground differ: the same world and God’s revelation to both, but no neutral reading of it (DeMar on Bahnsen, Checked for what DeMar says)."],
scripture:["Genesis 8:22","Genesis 1:27","Romans 1:19–21","Colossians 2:3"],study:"westminster",sources:[S.kjvText,S.bahnAR,S.demarPA]},
{id:"cv-tag-25",ism:"tag",title:"“Logic reflects God’s thinking? That says nothing.”",persona:"Philosophy student who says the claim is empty and asks whether God can make a square circle",level:3,
opener:"A philosophy student says that calling logic ‘the thinking of God’ is a non-statement. He asks what God’s thinking is, whether God can be irrational, and whether God can make a square circle.",
turns:[
{say:"Saying logic reflects God’s thinking is empty. You don’t know what God thinks. And can God make a square circle?",
 a:{t:"Those are fair questions and I’d like to answer them one at a time. First, what I mean: I’m not claiming to read God’s mind. I’m saying the Bible tells us what God is like, and one thing it says is that he cannot lie (Titus 1:2) and cannot deny himself (2 Timothy 2:13). So he is never self-contradictory, and the laws of logic fit that. Is that the sort of thing you wanted me to say, or is the objection deeper?",f:"You took the objection seriously, answered from Scripture (Titus 1:2; 2 Timothy 2:13, KJV) and asked what he meant. Stein pressed this in the 1985 rebuttal (Checked); you did not claim to read God’s mind."},
 b:{t:"God can do anything, so yes.",f:"It falls into his trap, since it makes God self-contradictory.",push:"Then your God is irrational."},
 c:{t:"That’s a silly question.",f:"He raised it in a serious debate; dismissing it ends the talk.",push:"You can’t answer it."},
 fix:{t:"Let me answer properly: Scripture says God cannot deny himself, so a contradiction is not something he does.",f:"A fair return."}},
{say:"But you don’t know what God’s thinking is like. You can’t understand him.",
 a:{t:"There’s a distinction I find helpful. Bahnsen says in Presuppositional Apologetics, chapter 2, that God is incomprehensible but not inapprehensible: we cannot know him exhaustively, but we can know him truly, because he has told us (Romans 11:33–34; Ephesians 3:8). The 1689 Confession says the same, that his essence is beyond our grasp and yet he reveals himself (ch. 2). So I don’t say I know everything about his mind. I say I know what he has said, and that his truthfulness is why reasoning holds. What account do you give of why logic is universal and unchanging?",f:"You separated knowing truly from knowing exhaustively (Presuppositional Apologetics, ch. 2, Checked; 1689 ch. 2, in the app’s copy) and turned the question back. In the debate Stein said no philosopher has an agreed account of logic (Checked)."},
 b:{t:"It’s a mystery, so don’t ask.",f:"It shuts down the question he is entitled to ask.",push:"So it’s a dodge."},
 c:{t:"You just can’t understand.",f:"An insult, and it ignores that his question has a reasonable answer.",push:"That’s condescending."},
 fix:{t:"I’m sorry. I do know something true about God: he doesn’t lie. Can I show you how that bears on logic?",f:"A fair correction."}}
],
ending:{strong:"He still thought the point was disputed but said it was a more careful answer than he expected.",repaired:"You recovered and he stayed willing.",closed:"He felt brushed off and left."},
debrief:["Take the questions seriously: what God’s thinking is, whether he can be irrational, and the square circle. Stein asked them in the 1985 rebuttal (Checked).","Answer from what Scripture says about God’s nature: he cannot lie and cannot deny himself (Titus 1:2; 2 Timothy 2:13). A contradiction is not something God does, so it does not limit his power.","Distinguish knowing truly from knowing exhaustively: incomprehensible, not inapprehensible (Bahnsen, Presuppositional Apologetics, ch. 2, Checked; 1689 ch. 2).","Ask him for his own account of the laws of logic. Stein said philosophers don’t agree on one; Bahnsen’s question was what accounts for them.","Don’t say he can’t reason, and don’t say ‘mystery’ to end the talk."],
scripture:["Titus 1:2","2 Timothy 2:13","Romans 11:33–34","Ephesians 3:8","Isaiah 55:8–9"],study:"westminster",sources:[S.kjvText,S.bahnPA,S.bahnStein,S.lbc1689]},

{id:"cv-tag-26",ism:"tag",title:"“‘God did it’ isn’t an explanation. How did he create?”",persona:"Science teacher who says ‘God created it’ explains nothing",level:3,
opener:"A science teacher says that ‘God created it’ is not an explanation, because it does not say how. He wants to know how God did it and why.",
turns:[
{say:"‘God made it’ explains nothing. How did he make it? Show me the mechanism.",
 a:{t:"I understand why it sounds that way, and I like that you want a real answer. Scripture does say how in one sense: God spoke and it was (Genesis 1:3; Psalm 33:6, 9; Hebrews 11:3). It doesn’t give a physics. So I’d put it this way: when we explain a painting by a painter, we are giving a real explanation even before we know the brushwork. Do you accept that, or do you think an explanation must always be mechanical?",f:"You granted the question, gave Scripture’s answer (Genesis 1:3; Psalm 33:6, 9; Hebrews 11:3, KJV), admitted what it does not say, and asked what he counts as explanation. Stein made this objection in the 1985 debate (Checked)."},
 b:{t:"God’s ways are beyond us.",f:"True in its place (Isaiah 55:8–9), but here it sounds like an evasion.",push:"That’s a concession that you have no explanation."},
 c:{t:"Science can’t explain everything.",f:"It dodges his point.",push:"I didn’t say it could."},
 fix:{t:"Let me say it better: Scripture says he made it by his word and does not describe the mechanism.",f:"A fair correction."}},
{say:"Then why did he do it? Without how and why it’s just words.",
 a:{t:"Scripture does answer why, and I can tell you what it says: God made all things for the glory of his power, wisdom and goodness (Revelation 4:11; Psalm 19:1; 1689 ch. 4 para. 1). That’s a personal explanation, the kind we give for any act of a person. I don’t think it competes with science. Science asks how in the natural order, and I’m glad to have it. What I would ask is what makes that order dependable at all (Genesis 8:22), and what account you give for why there is anything. Would you tell me yours?",f:"You gave Scripture’s answer on why (Revelation 4:11, KJV; 1689 ch. 4, in the app’s copy), kept science and creation from competing, and asked for his own account. You did not claim to know the mechanism."},
 b:{t:"Because he’s God and he can.",f:"Thin, and it ends the talk.",push:"So there’s no reason."},
 c:{t:"Science is just a theory.",f:"A slogan that will cost you his respect.",push:"You don’t know what a theory is."},
 fix:{t:"Let me answer properly: Scripture gives God’s glory as the reason, and I take science to describe how he orders the world.",f:"A good return."}}
],
ending:{strong:"He still wanted a mechanism but granted that a personal explanation is a real kind of explanation.",repaired:"You recovered and he stayed willing.",closed:"He felt you were dodging and ended the talk."},
debrief:["Welcome the demand for an explanation and say what Scripture does and does not give: by his word (Genesis 1:3; Psalm 33:6, 9; Hebrews 11:3), no mechanism.","Distinguish personal explanation (a painter) from mechanical explanation (the brushwork); both are real.","Answer why from Scripture: his glory (Revelation 4:11; 1689 ch. 4).","Don’t set creation against science. Ask what makes nature’s order dependable (Genesis 8:22) and what his own account of existence is.","Stein’s car-and-General-Motors example (Checked) assumes only one kind of explanation counts."],
scripture:["Genesis 1:3","Psalm 33:6","Psalm 33:9","Hebrews 11:3","Revelation 4:11","Genesis 8:22"],study:"westminster",sources:[S.kjvText,S.bahnStein,S.lbc1689]}
];
