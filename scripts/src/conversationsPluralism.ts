import type{Conv}from './conversationTypes';
import{S}from './conversationSources';
// Pluralism: 2 branching conversations (v3.64). Original scripts.
export const pluralismConvs:Conv[]=[
{id:"cv-plu-01",ism:"pluralism",title:"“All religions lead to the same God”",persona:"Coworker",level:1,
opener:"A friendly coworker says all religions are paths up the same mountain and it doesn’t matter which one you follow.",
turns:[
{say:"I think all religions basically lead to the same God. They’re just different paths.",
 a:{t:"I can see why that’s appealing, and I appreciate that you respect other people’s faiths. Can I ask what you think the religions agree on? I’d like to understand your picture before I say how I see it.",f:"You granted the motive and asked a question. The IEP rejects “naive” pluralism, the view that all religions are basically the same."},
 b:{t:"That’s not true.",f:"A flat contradiction with no listening.",push:"Why not?"},
 c:{t:"They’re all false except mine.",f:"Blunt.",push:"That’s arrogant."},
 fix:{t:"I’m sorry, I was blunt. What do you think the religions agree on?",f:"A kinder start."}},
{say:"That there’s a higher power and we should be good to each other.",
 a:{t:"That’s a real overlap. They also disagree on big things: whether God is one or many or none, whether Jesus is God, whether we are saved by what we do or by what God does. Those can’t all be true as stated. John Hick, who held your view, accepted that and said the core claims of each religion are partly false. I’d rather take the claims seriously on their own terms.",f:"You granted the overlap, named real conflicts, and used the IEP’s account of Hick accurately."},
 b:{t:"They only agree on little things.",f:"Overstated.",push:"Not true."},
 c:{t:"Other religions are demonic.",f:"An unsupported claim.",push:"Wow."},
 fix:{t:"They share real things. They also disagree on big questions like who God is and how we are saved.",f:"A fairer statement."}},
{say:"But the Christian claim is that only Jesus saves. How is that not arrogant?",
 a:{t:"I understand why it sounds that way. Jesus himself said no one comes to the Father except through him (John 14:6), and the apostles said the same (Acts 4:12). I hold that because I think it’s true, not because I think I’m better. I’d say that anyone who says all roads are equal is also making a claim about what’s true. I’d be glad to hear why you think yours is right and to tell you why I think mine is.",f:"You gave Scripture, separated truth from pride, and treated the claim as equal on both sides."},
 b:{t:"It’s just what I was taught.",f:"Weak; it leaves your case unstated.",push:"Isn’t that what everyone says?"},
 c:{t:"Yes, I am right and you are wrong.",f:"Harsh.",push:"Wow."},
 fix:{t:"I hold it because I believe it’s true, not because I’m better. And I’d like to hear why you hold yours.",f:"A humbler restatement."}}
],
ending:{strong:"She saw that the exclusive claim was about truth, not pride, and asked to read John’s Gospel.",repaired:"You recovered and she stayed friendly.",closed:"She felt judged and changed the subject."},
debrief:["Ask what the person thinks the religions share before replying.","Grant the real overlap and name the real conflicts (IEP: pluralism has to deal with incompatible core claims).","John 14:6 and Acts 4:12 are exclusive claims; hold them with humility, not pride.","Everyone makes truth claims, including pluralists."],
scripture:["John 14:6","Acts 4:12","Acts 17:22–31"],study:"ism-pluralism",sources:[S.iepDiversity]},

{id:"cv-plu-02",ism:"pluralism",title:"“Isn’t exclusivism intolerant?”",persona:"Neighbor",level:2,
opener:"A neighbor says that claiming only one religion is true is the root of intolerance and religious conflict.",
turns:[
{say:"Religious people who think only they are right cause so much conflict. Doesn’t exclusivism breed intolerance?",
 a:{t:"There’s a real history there, and I won’t pretend there isn’t. I’d like to separate two things: believing one religion is true, and treating people badly. Can we talk about whether the first leads to the second?",f:"You granted the history and separated truth from conduct. The IEP says exclusivism does not logically entail arrogance or intolerance."},
 b:{t:"No religion causes conflict.",f:"Untrue.",push:"Come on."},
 c:{t:"Atheists have done worse.",f:"A tu quoque that dodges.",push:"That’s a dodge."},
 fix:{t:"I shouldn’t dodge. There is a real history, and I’d like to separate believing something is true from how we treat people.",f:"A fairer reply."}},
{say:"If you really think others are wrong, how can you respect them?",
 a:{t:"We do that all the time. I think my doctor friend is wrong about some things and I still respect and love him. Jesus told his followers to love their enemies. And the Baptist tradition I belong to has argued for liberty of conscience, that no one should be forced to believe. I can think you’re mistaken and still defend your right to believe and worship freely.",f:"A clear analogy and an accurate pointer to the Baptist tradition (verify the Confession wording before quoting)."},
 b:{t:"I can’t respect them.",f:"Contradicts your own Lord.",push:"Then I was right."},
 c:{t:"Respect is overrated.",f:"Harmful.",push:"That says it all."},
 fix:{t:"I should say it better: I can disagree and still respect and love people. Jesus told us to love our enemies.",f:"A better statement."}},
{say:"But you still think I’m wrong about what matters most.",
 a:{t:"Yes, honestly, I do, and I’d expect you to think the same about me on some things. That’s what disagreement is. What matters is that we can talk, listen, and treat each other well. I’d be glad to tell you why I believe what I do, and to hear why you don’t.",f:"Honest, warm, and mutual."},
 b:{t:"I’m not saying you’re wrong.",f:"Dishonest.",push:"Then what are you saying?"},
 c:{t:"You’ll find out later.",f:"Threatening.",push:"That’s cruel."},
 fix:{t:"I do think we disagree on something important. I’d like to listen to you and tell you why I believe what I do.",f:"Honest again."}}
],
ending:{strong:"He said that was the first time a Christian had separated belief from treatment so plainly, and he was willing to keep talking.",repaired:"You recovered and the conversation stayed civil.",closed:"He felt judged and ended it."},
debrief:["Separate believing a claim is true from how people are treated.","The IEP says exclusivism does not by itself entail arrogance or intolerance.","You can defend others’ freedom to believe; the 1689 Confession ch. 21 speaks of liberty of conscience (verify wording).","Be honest that you think the other person is mistaken, and say you expect the same of them."],
scripture:["Matthew 5:44","Romans 12:18","1 Peter 3:15"],study:"ism-pluralism",sources:[S.iepDiversity,S.sepReligiousDiversity]}
];
