import type{Conv}from './conversationTypes';
import{S}from './conversationSources';
// Monism: 2 branching conversations (v3.64). Original scripts.
export const monismConvs:Conv[]=[
{id:"cv-mon-01",ism:"monism",title:"“Everything is one; separation is an illusion”",persona:"Meditation friend",level:1,
opener:"A friend who meditates says the sense of being separate from the world and from God is an illusion, because everything is one.",
turns:[
{say:"In meditation I feel that everything is one and the separation between me and the world is an illusion.",
 a:{t:"Thank you for telling me; that sounds meaningful to you. I see it differently, and I’d like to understand yours first. When you say everything is one, do you mean the universe is one thing, or that there is one divine reality behind it?",f:"You listened, granted the experience, and asked which kind of monism she means. The Stanford entry says there are many monisms."},
 b:{t:"That’s just a feeling.",f:"Dismissive. A feeling may be real; the question is what it shows.",push:"You haven’t tried it."},
 c:{t:"That’s demonic.",f:"Harsh and unfounded for a friend, and it ends the conversation.",push:"Wow."},
 fix:{t:"I’m sorry, that was dismissive. I’d like to hear what the experience is like and what you take it to mean.",f:"A kind return."}},
{say:"I mean there is one reality, and God and the world are not really two.",
 a:{t:"Thank you. The Bible does teach that God is one, but it also teaches that God made the world and is distinct from it. Isaiah 40 asks to whom you will compare God. Paul says in Athens that God is not far from each of us, yet he made the world and is Lord of it (Acts 17). So I’d say God is near but not identical to what he made.",f:"Scripture first; distinct but near. Isaiah 40 and Acts 17 are the passages."},
 b:{t:"The Bible says God is one too.",f:"True but it blurs two senses of “one.”",push:"So we agree."},
 c:{t:"That’s pantheism and it’s wrong.",f:"A label with no reason.",push:"You haven’t listened."},
 fix:{t:"The Bible says God is one, but it also says he made the world and is not the same as it. That’s where I’d differ.",f:"A cleaner statement."}},
{say:"But if God is separate from the world, isn’t he distant? Oneness feels closer.",
 a:{t:"That’s a real longing, and I think it’s a good one. Christians say God is both over us and with us: Paul says in him we live and move and have our being. And in Christ God came near in person. It’s nearness without dissolving you into him, so that he can love you and you can know him.",f:"You honored the longing and showed nearness without identity."},
 b:{t:"God is close if you believe.",f:"Vague.",push:"How?"},
 c:{t:"Oneness is a lie.",f:"A flat contradiction.",push:"I think you’re closed-minded."},
 fix:{t:"I should have heard the longing. Christians say God is near, in Christ, without erasing the difference between him and us.",f:"A better answer."}}
],
ending:{strong:"She saw that the Bible’s God is near but distinct, and she asked to talk more.",repaired:"You recovered and she stayed open.",closed:"She felt dismissed and left the conversation."},
debrief:["Ask which monism is meant: the universe is one thing, one divine reality, or one highest kind of stuff. The Stanford entry says there are many.","Grant what is true: God is one, and God is near.","Scripture keeps the Creator and the creature distinct (Isaiah 40; Acts 17; Romans 1:25).","Don’t just label it pantheism; ask and listen first.","The Hindu forms of monism are in the Hinduism pages; the Stanford entry does not discuss them."],
scripture:["Isaiah 40:18","Acts 17:24–28","Romans 1:25"],study:"ism-monism",sources:[S.sepMonism]},

{id:"cv-mon-02",ism:"monism",title:"“Isn’t God just nature itself?”",persona:"Philosophy student",level:2,
opener:"A philosophy student who has been reading Spinoza says God and nature are the same thing and a creator is unnecessary.",
turns:[
{say:"I’ve been reading Spinoza. God is just nature, one substance, and a creator standing outside it is an unnecessary add-on.",
 a:{t:"Spinoza is a serious thinker, and a lot of people argue about how to read him; I’d want to be careful not to caricature him. What problem do you think the one-substance view solves that a creator doesn’t?",f:"You respected the thinker, noted that attributions are disputed (the Stanford entry says so), and asked a question."},
 b:{t:"Spinoza was an atheist.",f:"Too quick; the label is contested.",push:"That’s not fair."},
 c:{t:"You should read the Bible instead.",f:"A brush-off.",push:"I have read it."},
 fix:{t:"I was too quick. Spinoza’s view is argued over. What problem does the one-substance view solve for you?",f:"A fair restart."}},
{say:"It explains everything with the simplest picture: one thing, no gap between God and the world.",
 a:{t:"I see the appeal of simplicity. The Stanford entry notes that the strongest case for existence monism is that it is the simplest sufficient picture, and also that it has to explain away the many things we ordinarily meet. I’d add that the Bible’s God is not a thing among things; he made all things, and it is the whole Christian picture, with a Creator who is personal, that I’d compare on simplicity and on what it explains.",f:"You used the source accurately, noted a cost, and moved to a comparison of worldviews."},
 b:{t:"Simple isn’t always true.",f:"True but thin.",push:"But is it false?"},
 c:{t:"Nature can’t be God.",f:"Asserted, not argued.",push:"Why not?"},
 fix:{t:"Simplicity counts for something. I’d compare the two pictures on what each explains, including persons and moral law.",f:"A more careful reply."}},
{say:"But the Bible says God is one. That sounds like what I’m saying.",
 a:{t:"It does say God is one, in Deuteronomy 6:4. The question is what it means by that. In the same Bible God made the heavens and the earth and is distinct from them, and God is one in three persons. So the unity is in God, who is not the world. That’s a different claim from saying the world is one thing.",f:"You granted the verse and kept the two senses of “one” apart."},
 b:{t:"God is more than nature.",f:"True, but you skipped the verse.",push:"Why do you say that?"},
 c:{t:"You’re misreading it.",f:"A put-down.",push:"I’m reading it plainly."},
 fix:{t:"You’re right that the Bible says God is one. What I want to separate is that from saying the world is one thing.",f:"A gracious fix."}}
],
ending:{strong:"He saw that “God is one” and “the world is one” are different claims and asked for more reading.",repaired:"You recovered and the conversation stayed open.",closed:"He felt lectured and went quiet."},
debrief:["Don’t caricature Spinoza; even the Stanford entry says attributions of existence monism to him are disputed.","Grant the simplicity argument and then ask what the picture costs and what it explains.","Deuteronomy 6:4 teaches that God is one; that is not the same as saying the world is one thing.","Present the Creator–creature distinction and the Trinity as part of a whole worldview to compare (our argument)."],
scripture:["Deuteronomy 6:4","Isaiah 40:25–26","Colossians 1:16–17"],study:"ism-monism",sources:[S.sepMonism]}
];
