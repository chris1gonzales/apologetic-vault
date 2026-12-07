import type{Conv}from './conversationTypes';
import{S}from './conversationSources';
// Skepticism: 2 branching conversations (v3.64). Original scripts.
export const skepticismConvs:Conv[]=[
{id:"cv-ske-01",ism:"skepticism",title:"“How do you know we’re not in a simulation?”",persona:"Coworker",level:1,
opener:"A coworker who likes science fiction asks how you can know reality is real and not a simulation.",
turns:[
{say:"How do you know any of this is real? We could all be in a simulation.",
 a:{t:"That’s a fun question, and philosophers take it seriously. I can’t prove it can’t be so. What would count as evidence either way?",f:"You granted that the question is serious (the Stanford entry uses The Matrix as its example) and asked for criteria."},
 b:{t:"That’s silly.",f:"Dismissive; it is a standard philosophical puzzle.",push:"It’s a real question."},
 c:{t:"Because the Bible says so.",f:"A conversation-ender and it doesn’t answer the puzzle.",push:"That’s circular."},
 fix:{t:"I shouldn’t brush it off. It’s a real puzzle. What would count as evidence either way?",f:"A better answer."}},
{say:"Nothing could count, which is the point. A perfect simulation looks just like reality.",
 a:{t:"Right, and the Stanford entry makes that point: nothing inside a perfect simulation could show it is one. That’s different from ordinary doubt, where we can check. So I’d say nobody can prove it from the inside. I think we have reasons for trusting our minds anyway, and the question is what grounds that trust.",f:"You accurately distinguished philosophical from ordinary doubt and moved to grounds."},
 b:{t:"Then you can’t know anything.",f:"You jumped to a conclusion.",push:"Maybe so."},
 c:{t:"You’re being ridiculous.",f:"Rude.",push:"Hm."},
 fix:{t:"That’s right: from the inside it can’t be shown. The question is what could ground our trust in our minds.",f:"A clearer answer."}},
{say:"So what grounds yours?",
 a:{t:"I’d say the Bible gives a reason: a wise God made us and the world to fit, so that we can know it truly if not completely. That isn’t a proof you’ll accept without sharing the starting point, and I’d admit that. But I’d ask what grounds your trust in your own reasoning, since you used reasoning to doubt it.",f:"Honest, a worldview comparison, and gentle. It does not claim to refute the skeptic."},
 b:{t:"Faith.",f:"Too thin.",push:"That’s not an answer."},
 c:{t:"You’re just doubting to avoid God.",f:"Presumptuous.",push:"That’s unfair."},
 fix:{t:"I think a wise Creator made minds and world to fit, which gives a reason to trust them. I don’t claim it proves anything you haven’t agreed to.",f:"An honest restatement."}}
],
ending:{strong:"He enjoyed the exchange and said he would think about what grounds his own trust in reason.",repaired:"You recovered and the conversation stayed friendly.",closed:"He decided you didn’t take the question seriously."},
debrief:["Ordinary doubt can be checked; philosophical skepticism asks a doubt that nothing inside the system could settle (Stanford).","Take the puzzle seriously; do not call it silly.","The Christian reason for trusting our minds is a worldview claim, not a neutral proof (our argument); say so.","Don’t say the skeptic is just avoiding God."],
scripture:["Proverbs 20:12","Colossians 2:3"],study:"ism-skepticism",sources:[S.sepSkepticism]},

{id:"cv-ske-02",ism:"skepticism",title:"“Nobody can really know anything”",persona:"College student",level:2,
opener:"A college student says nobody can really know anything for certain, so you shouldn’t claim to know God.",
turns:[
{say:"Nobody can really know anything for sure. So how can you say you know God exists?",
 a:{t:"Good question. I’d like to separate two things: knowing something with absolute certainty, and knowing it well enough to rely on it. What do you mean by “know”?",f:"You asked for a definition rather than refuting a slogan."},
 b:{t:"That’s self-refuting.",f:"A common reply, but the Stanford entry does not accept the simple version.",push:"No, I only said I can’t be sure."},
 c:{t:"I just know.",f:"No answer.",push:"That’s not a reason."},
 fix:{t:"Let me ask a better question: what do you mean by “know,” and what would count as knowing something?",f:"A cleaner start."}},
{say:"I mean certainty, no possibility of being wrong.",
 a:{t:"Then I’d agree that few things meet that bar, and Christians hold that only God knows everything exhaustively. Scripture says we know truly but not as God does. But I’d ask whether the bar is the right one. Do you know your name, or that you have a hand?",f:"You granted the point, stated the Christian view of limited knowledge, and asked a gentle question."},
 b:{t:"You can be certain of God.",f:"Overclaims.",push:"How?"},
 c:{t:"That’s a ridiculous standard.",f:"Dismissive.",push:"I’m serious."},
 fix:{t:"Few things meet that bar. Scripture says we know truly but not exhaustively. I’d ask whether it’s the right bar for ordinary knowledge too.",f:"A fairer answer."}},
{say:"I guess I do act as if I know some things. But religion is different.",
 a:{t:"Fair. Belief in God is not like checking your hand, and I don’t claim it is. I’d say the Bible presents God as the one who made us able to know anything, so the question of whether we can know God is tied to how we know anything. I’d be glad to look at the case with you, and I’d also like to hear what would count as evidence for you.",f:"Honest about the difference and gently connects the two questions."},
 b:{t:"No, it’s the same.",f:"Overstates.",push:"Is it?"},
 c:{t:"You’re avoiding the question.",f:"Accusing.",push:"I’m not."},
 fix:{t:"You’re right that it isn’t the same. I’d like to hear what would count as evidence for you.",f:"An honest restatement."}}
],
ending:{strong:"She saw that her doubt about God and her trust in ordinary knowledge needed to be explained together.",repaired:"You recovered and she kept talking.",closed:"She felt cornered and stopped engaging."},
debrief:["Ask what “know” means before you answer.","Don’t say “self-refuting” as a stopper; the Stanford entry says the simple charge does not work.","Scripture teaches true but not exhaustive human knowledge.","Be honest that belief in God differs from ordinary perceptual knowledge, and ask what would count as evidence."],
scripture:["Proverbs 1:7","Mark 9:24"],study:"ism-skepticism",sources:[S.sepSkepticism,S.sepSkepticismAncient]}
];
