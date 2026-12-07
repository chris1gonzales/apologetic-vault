// Learning path stages (v3.102). Reads existing Veritas content by id only.
export type PLesson={id:string,title:string,why:string,pages:[string,string][],drills:string[],who:string[],src:string[]};
export type PStage={id:string,n:number,title:string,intro:string,thread:string,lessons:PLesson[],track?:string};
export const stages:PStage[]=[
{id:'s1',n:1,title:'Foundation: Scripture, the method and the Confession',
 intro:'Everything later depends on this stage. Scripture is the ultimate standard, the apologetic method follows from that, and the 1689 Confession is a subordinate standard that must agree with the Bible.',
 thread:'The transcendental argument is taught here first, as Van Til and Bahnsen present it: it begins under Christ’s lordship with no pretended neutral ground, asks what every worldview must presuppose for reasoning, science and morals, and has two parts: the Christian account and an internal critique of the rival. Every later stage reuses it.',
 track:'a',
 lessons:[
 {id:'s1-1',title:'Scripture as the final standard',why:'Why the Bible is the unmoving standard by its own testimony, before any argument starts.',pages:[['apologeticsFramework','Standards & method'],['bibleReader','Bible Reader']],drills:[],who:[],src:['kjvText','lbc1689']},
 {id:'s1-2',title:'The transcendental argument and no neutral ground',why:'What the argument is, the two-fold method from Proverbs 26:4–5, and why no starting point is neutral. Read from Bahnsen’s Always Ready chs. 13–18.',pages:[['logicArgumentation','Logic & TAG']],drills:['cv-tag-01','cv-tag-02','cv-tag-05','cv-tag-17','cv-tag-21','cv-tag-24'],who:[],src:['kjvText','bahnAR','demarPA']},
 {id:'s1-4',title:'Circularity and the order of proof',why:'The answer to the charge of circularity, and how Old Princeton’s order of proof (Hodge and Warfield) differs from Van Til’s starting point.',pages:[['logicArgumentation','Logic & TAG']],drills:['cv-tag-22'],who:['hodgeWarfield'],src:['kjvText','bahnAR','hodgeWarfield']},
 {id:'s1-3',title:'The 1689 Confession as a subordinate standard',why:'What the Confession says about Scripture and how it is tested by Scripture.',pages:[['confession1689','1689 Confession']],drills:[],who:[],src:['lbc1689']}
 ]},
{id:'s2',n:2,title:'The Bible and its text',
 intro:'Most objections from Islam, skeptics and other groups attack the reliability of the text, so this stage comes before them: how we have the text, what variants are, and how to answer a claimed error.',
 thread:'The method here is to examine the critic’s own standard. A critic who says the text is unreliable must ground the standard he uses to judge reliability.',
 lessons:[
 {id:'s2-1',title:'Manuscripts, variants and preservation',why:'What a manuscript and a variant are, and what the Confession means by a text kept pure.',pages:[['understandingText','Understanding the text'],['textualCriticism','Inerrancy & the Bible’s text']],drills:[],who:['hodgeWarfield'],src:['kjvText','lbc1689','hodgeWarfield']},
 {id:'s2-2',title:'New Testament method and the three viewpoints',why:'The method page and the viewpoint comparison across the critical text, Majority Text and Confessional Text.',pages:[['ntMethod','NT method']],drills:[],who:[],src:['lbc1689']},
 {id:'s2-3',title:'Old Testament and Qur’an manuscript questions',why:'How the app handles Old Testament and Qur’an manuscript evidence.',pages:[['manuscriptCriticism','OT & Qur’an manuscripts']],drills:['cv-isl-05','cv-isl-08'],who:[],src:['kjvText']}
 ]},
{id:'s3',n:3,title:'Answering skeptics',
 intro:'Contradictions, genealogies, the resurrection, and the atheism, naturalism and agnosticism arguments. These use the method from stage 1 and the text from stage 2.',
 thread:'Skeptic arguments borrow what only the Christian view supplies: logic, uniformity, moral standards. The thread is to listen for the borrowed standard and ask where he gets it.',
 lessons:[
 {id:'s3-1',title:'Alleged contradictions and the scholars who answer them',why:'Judas, the tomb, Goliath, Annas and Caiaphas, and the genealogies, with who holds each explanation and how much of each was read.',pages:[['scholars','Who’s who: scholars cited']],drills:['cv-ob-01','cv-ob-06'],who:['calvin','poole','gill','africanus','hodgeWarfield'],src:['kjvText','hodgeWarfield','calvinGen','pooleLuke','gillLuke','bibDiff']},
 {id:'s3-2',title:'The virgin birth and Isaiah 7:14',why:'The Hebrew word, the sign to the house of David, and Calvin’s answer to Hezekiah and Isaiah’s son.',pages:[['scholars','Who’s who: scholars cited']],drills:['cv-ob-07'],who:['calvin'],src:['kjvText','calvinGen','almahVerify']},
 {id:'s3-3',title:'Atheism, naturalism and agnosticism',why:'The common objections and the reply that exposes what each view assumes.',pages:[['logicArgumentation','Logic & TAG']],drills:['cv-ath-02','cv-ath-07','cv-nat-02','cv-nat-04','cv-agn-01','cv-agn-05'],who:[],src:['kjvText']},
 {id:'s3-4',title:'The resurrection and hard questions',why:'The resurrection objection and the problem of evil as the app answers them.',pages:[['iAm','Jesus’ “I am” sayings']],drills:['cv-ob-05','cv-ath-04'],who:[],src:['kjvText']}
 ]},
{id:'s4',n:4,title:'Main worldviews: Islam, Roman Catholicism, Jehovah’s Witnesses, Latter-day Saints, Hinduism',
 intro:'The worldviews you are most likely to meet, taken together. For each: their own sources first, the main objections, and the Scripture that answers them.',
 thread:'Here the transcendental argument becomes an internal critique: ask what grounds each system’s reasoning, morality and knowledge, and whether its own sources can account for them.',
 track:'b',
 lessons:[
 {id:'s4-1',title:'Islam',why:'The Qur’an’s own words about Jesus, the Torah and Gospel, the crucifixion and preservation, and what the tafsir actually says.',pages:[['christologyIslam','Deity of Christ'],['trinity4171','Qur’an 4:171'],['torahQuran','Torah & Qur’anic accounts'],['quran','Qur’anic research']],drills:['cv-isl-01','cv-isl-02','cv-isl-04','cv-isl-06','cv-isl-16','cv-isl-17','cv-isl-20'],who:[],src:['pickthallQ','ibnKathir','kjvText']},
 {id:'s4-2',title:'Roman Catholicism',why:'Authority, Peter, justification, the Mass and Mary, answered from Scripture and the 1689.',pages:[['catholic','Roman Catholicism']],drills:['cv-rc-01','cv-rc-02','cv-rc-03','cv-rc-04','cv-rc-05'],who:[],src:['kjvText','lbc1689']},
 {id:'s4-3',title:'Jehovah’s Witnesses',why:'John 1:1, the Holy Spirit, John 8:58 and the claim of one organisation.',pages:[['jw','Jehovah’s Witnesses']],drills:['cv-jw-01','cv-jw-02','cv-jw-03','cv-jw-04'],who:[],src:['kjvText']},
 {id:'s4-4',title:'Latter-day Saints',why:'Restoration claims, the nature of God, grace and works, and the “pray about it” test.',pages:[['lds','Latter-day Saints']],drills:['cv-lds-01','cv-lds-02','cv-lds-03','cv-lds-04'],who:[],src:['kjvText']},
 {id:'s4-5',title:'Hinduism',why:'The texts, the schools, bhakti and practice, and the Reformed response. No Simulator drills exist for Hinduism yet.',pages:[['hinduTexts','Hinduism: texts'],['hinduSchools','Schools'],['hinduBhakti','Bhakti'],['hinduPractice','Practice'],['hinduResponse','Reformed response']],drills:[],who:[],src:['kjvText']}
 ]},
{id:'s5',n:5,title:'Eastern Orthodoxy',
 intro:'A tradition that shares the Trinity and Christ’s two natures with you. The stage is about agreeing where you agree and testing the differences by Scripture.',
 thread:'The thread is to ask how a claim about Tradition is tested. Scripture’s own test (Isaiah 8:20, Acts 17:11) is where the Orthodox and Reformed paths part.',
 lessons:[
 {id:'s5-1',title:'Tradition, authority and the Church',why:'Scripture within Tradition, the whole Church guarding the truth, and the test of true Tradition.',pages:[['churchHistory','Councils & the Fathers']],drills:['cv-or-01','cv-or-02'],who:[],src:['kjvText','lbc1689']},
 {id:'s5-2',title:'Theosis, icons and the Theotokos',why:'Union with God by grace, icons as windows, and Mary as the one who bore God.',pages:[['churchHistory','Councils & the Fathers']],drills:['cv-or-03','cv-or-04','cv-or-05'],who:[],src:['kjvText','lbc1689']}
 ]},
{id:'s6',n:6,title:'Specialist topics',
 intro:'The deeper material: the Gospel Q and the synoptic problem, Qur’an manuscript history, and the harder objections to the transcendental argument.',
 thread:'The argument must not become a slogan. Each lesson pairs it with the actual text, the history and the other person’s own claims, and the app labels what was read and what was not. The tests are logic, uniformity and science, morality and the paired contradictions; Frame’s disagreement and “which God?” stay open.',
 lessons:[
 {id:'s6-1',title:'The synoptic problem and Q',why:'The hypothesis, the evidence and the Reformed response.',pages:[['synopticQ','Synoptic Problem & Q'],['sonOfMan','Son of Man']],drills:[],who:[],src:['kjvText']},
 {id:'s6-2',title:'Qur’an origins and old codices',why:'Muhammad and Qur’an origins, including the old codices such as Ibn Mas‘ūd’s.',pages:[['muhammadQuran','Muhammad & origins'],['manuscriptCriticism','OT & Qur’an manuscripts']],drills:['cv-isl-08','cv-isl-11'],who:[],src:['pickthallQ']},
 {id:'s6-3',title:'Advanced transcendental argument',why:'Hume, Kant, circularity, “which god?”, “prove uniformity” and the paired contradictions.',pages:[['logicArgumentation','Logic & TAG']],drills:['cv-tag-07','cv-tag-09','cv-tag-13','cv-tag-14','cv-tag-15','cv-tag-19','cv-tag-23'],who:[],src:['kjvText','bahnAR','bahnPA']}
 ]}
];
