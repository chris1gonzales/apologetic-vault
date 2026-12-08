import type{Conv}from './conversationTypes';
import{S}from './conversationSources';
// v3.94. Original scripts built on Van Til's Christian Apologetics (ed. Edgar), Common Grace and Bahnsen's Presuppositional Apologetics, read for the passages named; paraphrased only.
// Van Til’s images (iron mask, water ladder, floor and beams, sun and cave) are credited to him and used as illustrations to ask questions, not as proofs. No claims about scientific literature or Hume scholarship beyond what was read.
export const tagConvs5:Conv[]=[
{id:"cv-tag-18",ism:"tag",title:"“Non-Christians discover truth, so your argument is false”",persona:"Scientist who is not a believer",level:3,
opener:"A friend who works in research says it’s absurd to claim unbelievers can’t think. He says atheists discover true things every day, so presuppositional apologetics must be wrong.",
turns:[
{say:"I do science. I find true things without believing in God. How can you say my reasoning depends on your God?",
 a:{t:"You’re right, and I don’t say otherwise. Van Til himself says it would be absurd to claim that non-Christians don’t discover truth. His claim is different: that non-Christians never use their own starting points consistently. Scripture says the truth about God is known and suppressed (Romans 1:18–21), so you can reason well and still be working from a view that can’t explain why reasoning works. May I ask how you think of the basis for your own work?",f:"You granted what’s true and stated Van Til’s claim accurately (Christian Apologetics, read; paraphrased) with Romans 1:18–21 (KJV). You asked a question and made no accusation."},
 b:{t:"You’re just borrowing from God.",f:"A taunt as an opener.",push:"I’m not borrowing anything."},
 c:{t:"Without God you can’t do science.",f:"False, and Van Til says the opposite about discoveries.",push:"I just did."},
 fix:{t:"I put that badly. You do science well. I’m asking what you think makes it possible.",f:"A gracious return."}},
{say:"What’s the inconsistency, exactly? Be specific. I don’t think there’s one.",
 a:{t:"Fair. Here’s the picture Van Til used, and I offer it as an illustration, not a proof. If someone held that everything came from chance, then his own reasoning and even the laws of logic would be products of chance, and he’d have no reason to trust them. It’s like a man made of water trying to climb out of an ocean of water on a ladder of water. I don’t know that you hold that. Do you think the universe came from chance, or do you think of it differently?",f:"You credited Van Til’s water-ladder image (Christian Apologetics, read), called it an illustration, and asked what he holds. You didn’t assume he is a chance-universe materialist."},
 b:{t:"You believe in chance, so you’re inconsistent.",f:"You can’t say what he believes.",push:"I never said that."},
 c:{t:"Science proves itself.",f:"A claim; he’ll ask how.",push:"Show me."},
 fix:{t:"I don’t know what you hold. That picture was Van Til’s. I’d like to hear your view.",f:"An honest return."}},
{say:"I don’t think it’s chance. I think it’s natural law. Things behave regularly and we discover how.",
 a:{t:"That’s a clear position, and it’s the one most scientists hold. Here’s my honest question: what makes the laws hold from one day to the next? I believe the answer is Genesis 8:22 and Jeremiah 33:25: God appointed the ordinances of heaven and earth, and day and night do not fail. I’m not saying you can’t do science without believing that. I’m saying that’s my reason, and I’d like to hear yours.",f:"You asked what grounds the regularity and gave Genesis 8:22 and Jeremiah 33:25 (KJV) as your own reason, without telling him he can’t do science."},
 b:{t:"Natural law needs a lawgiver.",f:"An assertion; he’ll say that’s the question.",push:"Why?"},
 c:{t:"Science is arrogant.",f:"An insult to a friend.",push:"That’s unfair."},
 fix:{t:"I put that badly. I’d like to hear why you think the laws hold, and I’ll share why I do.",f:"A fair return."}}
],
ending:{strong:"He did not agree, but said no Christian had granted his discoveries before asking him a question, and wanted to keep talking.",repaired:"You recovered and he stayed willing.",closed:"He felt accused of borrowing and left."},
debrief:["Grant it: non-Christians discover truth. Van Til says denying it would be absurd; his claim is that they never use their own methods consistently (Christian Apologetics, read).","Romans 1:18–21: they know and suppress. Don’t open with ‘you’re borrowing’.","Van Til’s water-ladder image is an illustration, credited to him (Christian Apologetics, read). Don’t assume your friend holds a chance universe.","Ask what grounds regularity; offer Genesis 8:22 and Jeremiah 33:25 as your reason.","Not read here: Van Til’s other works on science, and the scientific literature."],
scripture:["Romans 1:18–21","Genesis 8:22","Jeremiah 33:25","Colossians 1:17","Psalm 111:2"],study:"westminster",sources:[S.kjvText,S.vtCA,S.vtCG]},

{id:"cv-tag-19",ism:"tag",title:"“Prove the uniformity of nature”",persona:"Physics student who accepts induction on practical grounds",level:3,
opener:"A physics student says science assumes the future will be like the past because that’s how it has always worked. He asks what more you could want, and why bring God in.",
turns:[
{say:"We assume nature is uniform because it works. That’s all science needs. What’s your problem with it?",
 a:{t:"I don’t have a problem with science, and I’m glad it works. May I ask one question? When you say it works, you mean it has worked in the past. How do we know it will keep working? Van Til quotes A. E. Taylor saying science rests on the uniformity of nature but can’t demonstrate it, since every attempt to prove it presupposes it. Hume pressed the same point. I’m not claiming that makes science foolish. I’m asking what you think grounds it.",f:"You stated the problem accurately: Van Til quotes Taylor (Christian Apologetics, read) and Hume’s point (Enquiry IV, read). You didn’t attack science."},
 b:{t:"Hume proved science is irrational.",f:"An overclaim.",push:"Science works."},
 c:{t:"Science is built on faith.",f:"A slogan he’ll resent.",push:"That’s a false equivalence."},
 fix:{t:"I put that badly. Science works. I’m asking what makes the future like the past.",f:"A fair return."}},
{say:"Fine, everyone presupposes it. That doesn’t mean God. Why not just accept it as a basic fact about the universe?",
 a:{t:"You can, and I respect that it’s an honest position. Van Til’s answer, which I find persuasive, is that the God of the Bible, who upholds all things by the word of his power (Hebrews 1:3) and promised that seedtime and harvest won’t cease (Genesis 8:22), is what makes the uniformity make sense. He used an image: we can’t see the beams under a floor, but the idea of a floor holding up tables requires them. I’m not claiming that compels you. I’m saying that’s why I hold it, and I’d like to hear why a brute fact feels enough to you.",f:"You credited Van Til’s floor-and-beams image (Christian Apologetics, read) and Hebrews 1:3 and Genesis 8:22 (KJV), as your reason, and asked about the brute-fact view."},
 b:{t:"A brute fact is irrational.",f:"A verdict on a position you haven’t heard out.",push:"Why?"},
 c:{t:"The beams are God and you can’t see them.",f:"Misuses the illustration.",push:"That’s not an argument."},
 fix:{t:"I can’t say it’s irrational. I’d like to hear why you find it enough, and share why I don’t.",f:"An honest return."}},
{say:"And if I still say it’s a brute fact, you can’t make me believe otherwise.",
 a:{t:"No, I can’t, and I wouldn’t want to pretend I can. Scripture says that hearts are changed by the Holy Spirit, not by my arguments (1 Corinthians 2:14). What I can do is explain why I hold what I do, and I’m glad to listen to why you hold yours. If you’re willing, I’d like to look with you at Colossians 1:16–17, where it says that by him all things consist.",f:"You admitted the limit of persuasion (1 Corinthians 2:14, KJV), stayed kind, and offered Colossians 1:16–17. Consistent with 1 Peter 3:15."},
 b:{t:"Then you’ve lost the argument.",f:"Wrong frame, and triumphalism.",push:"I didn’t say that."},
 c:{t:"God will judge you for that.",f:"A threat.",push:"I’m leaving."},
 fix:{t:"I’m sorry. I don’t mean to win. I’d just like to share why I hold it.",f:"A gracious return."}}
],
ending:{strong:"He did not agree, but said no one had asked him why the future should resemble the past, and agreed to read Colossians 1 with you.",repaired:"You recovered and he stayed friendly.",closed:"He felt you attacked science and left."},
debrief:["Honour science. Ask what grounds uniformity; Van Til quotes A. E. Taylor that science can’t demonstrate it (Christian Apologetics, read); Hume made the same point (Enquiry IV, read).","Offer your reason: Genesis 8:22; Jeremiah 33:25; Hebrews 1:3; Colossians 1:16–17.","Van Til’s floor-and-beams image is an illustration to ask a question, not a proof (Christian Apologetics, read).","Admit you can’t make him believe (1 Corinthians 2:14); keep listening.","Not read here: the physics or philosophy of science literature, and whether a brute-fact view can be defended."],
scripture:["Genesis 8:22","Jeremiah 33:25","Hebrews 1:3","Colossians 1:16–17","1 Corinthians 2:14"],study:"westminster",sources:[S.kjvText,S.vtCA,S.humeEnq]},

{id:"cv-tag-20",ism:"tag",title:"“I believe in science, not Scripture”",persona:"Science student",level:2,
opener:"A university student says science is built on evidence and the Bible is built on faith. He says he’ll follow the evidence wherever it goes, and the Bible has nothing to add.",
turns:[
{say:"I follow the evidence. Science tests things. The Bible is just what people believe on faith.",
 a:{t:"I like that you follow the evidence, and I think that’s a good habit. Van Til used a picture I found helpful: you can’t prove the usefulness of the sun for seeing by turning to the darkness of a cave. The objects in the cave show the sun by receiving its light. Scripture says something like that: in thy light shall we see light (Psalm 36:9). I’m not saying evidence is worthless; I’m saying I think it’s lit by something. Does that picture make any sense to you?",f:"You affirmed him, credited Van Til’s sun-and-cave image (Christian Apologetics, read) as an illustration and cited Psalm 36:9 (KJV). You asked a question."},
 b:{t:"Science is a religion too.",f:"A slogan.",push:"That’s ridiculous."},
 c:{t:"Evidence can’t be trusted without the Bible.",f:"False; Van Til says non-Christians find truth.",push:"I just did."},
 fix:{t:"I put that badly. Evidence matters. I’m asking what lights it up, and I’d like to hear your view.",f:"A kinder return."}},
{say:"That’s a nice picture, but pictures aren’t evidence. It sounds unfalsifiable.",
 a:{t:"You’re right that pictures aren’t proof; I offer it to explain what I mean, not to prove it. Here’s what I’m saying plainly: science needs a world that has order, minds that can grasp it, and reasons to trust that the order continues. Scripture gives one reason (Proverbs 3:19; Colossians 1:17). I’m open to hearing what would count against it, and I’d like to hear what you think science itself needs.",f:"You admitted pictures aren’t proof and said plainly what you claim (Proverbs 3:19; Colossians 1:17, KJV). You invited his challenge. No claims about philosophy of science."},
 b:{t:"It’s proven by the Bible.",f:"Circular for him.",push:"That’s circular."},
 c:{t:"You’re too closed-minded to understand.",f:"An insult.",push:"Look who’s talking."},
 fix:{t:"I’m sorry. It’s a picture, not proof. I’d like to hear what you think science needs.",f:"A gracious return."}},
{say:"Plenty of scientists are Christians and plenty aren’t. They all do good science. So what’s the point of Scripture?",
 a:{t:"You’re right, and that fits what I think. Van Til said non-Christians do discover truth, and Scripture says the works of the Lord are great, sought out of all them that have pleasure therein (Psalm 111:2). Christians do science with joy as God’s work. But Scripture tells us what the evidence can’t: who we are and how we’re reconciled to him. If you’d like, I’d read John 1 with you, since it says the true Light lighteth every man.",f:"You granted his point, used Psalm 111:2 and John 1:9 (KJV) and offered a reading. Gentle."},
 b:{t:"Non-Christian scientists are fooled.",f:"False and insulting.",push:"They’re not."},
 c:{t:"Science can’t tell you what matters.",f:"A claim you can’t unpack here.",push:"Why not?"},
 fix:{t:"I can’t say that. Good scientists exist on both sides. I’d like to share what Scripture adds.",f:"An honest return."}}
],
ending:{strong:"He did not agree, but said he’d never heard Scripture described as light for evidence, and took a copy of John 1.",repaired:"You recovered and he stayed willing.",closed:"He felt you attacked science and left."},
debrief:["Affirm following the evidence. Offer Van Til’s sun-and-cave picture as an illustration, with Psalm 36:9 (Christian Apologetics, read).","Admit pictures aren’t proof. State plainly what you claim: science needs order, minds that fit, and reasons to trust the order (Proverbs 3:19; Colossians 1:17).","Grant that good scientists exist on both sides (Van Til, read); don’t say non-Christians are fooled.","Offer John 1 and Psalm 111:2; stay curious.","Not read here: the philosophy of science, and Van Til’s other writing on science."],
scripture:["Psalm 36:9","John 1:9","Proverbs 3:19","Colossians 1:17","Psalm 111:2"],study:"westminster",sources:[S.kjvText,S.vtCA,S.vtCG]}
];
