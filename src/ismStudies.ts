import type{Study}from './data';
// Worldview studies (v3.60). Original summaries, paraphrased. Source status: Secondary or Verify unless a link says Checked.
const practice=(ism:string)=>({heading:'Practice this study',body:'Open Apologetics Simulator, choose the Conversations tab, and filter by '+ism+'. Each conversation has branching replies and a debrief. They are curated scripts, not AI-generated.'});
export const ismStudies:Study[]=[
{id:'ism-atheism',title:'Atheism: Understanding and Answering It',module:'apologetics',
summary:'What atheists mean, the strongest arguments they make, how to answer fairly from Scripture and presuppositional method, and the mistakes to avoid.',
passages:['Romans 1:18–20','Psalm 14:1','Acts 17:22–31','Colossians 2:3'],
sections:[
{heading:'What it claims',body:'Atheism is not one view. Philosophers distinguish positive (strong) atheism, the claim that there is no God, from negative (weak) atheism, simply lacking belief. Antony Flew popularized the terms “positive” and “negative” atheism and argued that the burden of proof should rest on theists (an advocate source). Many people today use “atheist” in the weaker sense. Ask which they mean before you answer.'},
{heading:'Why people hold it',body:'Common reasons include the problem of evil and suffering, the perceived success of science, bad experiences with religion, the claim that faith lacks evidence, and the appeal of independence. Treat each as a real person’s reason, not merely an argument. Some are wounded, some are intellectually serious, and some simply have never been asked to examine their starting points.'},
{heading:'What Scripture says',body:'Romans 1:18–20 teaches that God’s existence and power are clearly seen in creation and that people suppress this truth in unrighteousness. Psalm 14:1 speaks of the fool who says there is no God, a moral and spiritual description, not an insult to be used against a neighbor. Acts 17 shows Paul reasoning from creation and from the culture’s own thinkers, then pointing to Christ and the resurrection. Scripture is the final authority, and the 1689 Confession is subordinate to it.'},
{heading:'The presuppositional approach (Van Til)',body:'Van Til’s Apologetics syllabus (1959) argues that no one reasons from neutral ground (ch. 4), that the unbeliever suppresses a knowledge of God he cannot escape (ch. 3), and that popular atheists and agnostics who say they will accept only what reason shows them nonetheless depend on authority every day (ch. 5). The aim is not to win a shouting match but to ask which starting point can make sense of logic, order, and morality. Frame’s review of the Bahnsen–Stein debate (secondary source) notes that the transcendental argument impressed the audience but that even a sympathetic reader had questions about how different it is from older arguments, and that Stein was not the strongest opponent. Use the method humbly.'},
{heading:'Arguments atheists make, and fair replies',body:'Burden of proof: grant the definition and ask what counts as evidence. Who created God: clarify that Christians do not say everything needs a cause, and God is eternal and uncreated. Evil: pastoral care first, argument later. Dawkins’s Ultimate 747 Gambit: critics such as Gage and Wielenberg argue that it targets a God that few classical theists affirm, and Plantinga’s review makes a related point about divine simplicity. These are secondary sources; verify before quoting them.'},
{heading:'Mistakes to avoid',body:'Do not caricature, do not mind-read, do not use Scripture as a club, do not bluff, do not threaten, and do not claim a proof that ends all debate. Do not use whataboutism. Do not claim knowledge of God’s purposes in someone’s grief. Do not argue over definitions when the person means something fair by them.'},
practice('Atheism')],
sources:['Flew, The Presumption of Atheism (1972) (advocate; excerpts read)','Gage; Wielenberg; Plantinga review (Dawkins’s argument)','Frame, on the Bahnsen–Stein debate','Van Til, Apologetics (1959 syllabus), chs. 3–5 (read in part; OCR scan)'],
tags:['atheism','worldview','apologetics','presuppositional','Van Til','Dawkins','Flew','burden of proof'],
links:[
{t:'Flew, The Presumption of Atheism (Infidels summary) (advocate)',u:'https://infidels.org/?p=24209',b:'secondary'},
{t:'Gage: critique of Dawkins’s Ultimate 747 Gambit',u:'https://philarchive.org/archive/GAGITG',b:'secondary'},
{t:'Wielenberg: Dawkins’s Gambit and God’s simplicity',u:'https://philarchive.org/archive/WIEDGH',b:'secondary'},
{t:'Plantinga’s review of The God Delusion (excerpts)',u:'https://webpages.uidaho.edu/ngier/Dawkins.htm',b:'secondary'},
{t:'Frame on the Bahnsen–Stein debate',u:'https://frame-poythress.org/bahnsen-at-the-stein-debate/',b:'secondary'},
{t:'Stanford Encyclopedia: Atheism and Agnosticism',u:'https://plato.stanford.edu/entries/atheism-agnosticism/',b:'secondary'}]},

{id:'ism-naturalism',title:'Naturalism: Understanding and Answering It',module:'apologetics',
summary:'Methodological versus metaphysical naturalism, the arguments people make from science, miracles, mind and morality, and a Christian response that takes science seriously.',
passages:['Genesis 1:1','Psalm 19:1–4','Colossians 1:16–17','1 Corinthians 15:14–19'],
sections:[
{heading:'What it claims',body:'Naturalism, in the broad philosophical sense, is the view that reality is natural and that nothing supernatural exists. Distinguish methodological naturalism (science looks for natural causes as a method) from metaphysical naturalism (only natural things exist). The first is a working rule. The second is a worldview claim, and it is the one a Christian disputes. Stanford’s overview gives the range of senses (verify details before citing).'},
{heading:'Why people hold it',body:'Science’s success, the explanatory power of evolution and physics, the apparent regularity of nature, and distrust of reports of miracles lead many to conclude that nature is all there is. A naturalist often sees himself as following the evidence.'},
{heading:'What Scripture says',body:'Scripture presents nature as created and upheld by God (Genesis 1; Psalm 19; Colossians 1:16–17), so the ordered world science studies is not a rival to God but a work of God. Scripture also reports real acts of God in history, centered on the resurrection of Christ, and Paul ties the truth of the gospel to that event (1 Corinthians 15:14–19).'},
{heading:'Where the worldview is tested',body:'Questions to ask kindly: What grounds the uniformity of nature that science assumes? What accounts for universal laws of logic? How does a mind shaped by survival come to trust abstract truth (Plantinga’s evolutionary argument against naturalism, which has critics)? Where does moral obligation come from? Van Til (Apologetics syllabus, ch. 4) uses A. E. Taylor’s point that science cannot prove its own uniformity and argues that the Christian worldview can account for it; present this as a worldview comparison, not a final proof. These claims are Secondary or Verify.'},
{heading:'Miracles, mind, and morality',body:'Hume’s argument against miracles is serious, and critics say it assumes what it needs to show. Do not defend every miracle report; focus on the central one, the resurrection of Jesus. On mind and body, Christians differ in how they explain the relation, so state the difficulty honestly. On morality, an evolutionary account may explain why we feel moral without explaining why anything is truly obligatory.'},
{heading:'Mistakes to avoid',body:'Do not deny the science, do not say all great scientists were Christians, do not use “just a theory,” do not call every naturalist closed-minded, and do not rest on gap arguments. On Genesis, Christians have read the text in different ways; this study takes no position on the age of the Earth and does not use it as a test of the gospel. Verify any historical claim before using it.'},
practice('Naturalism')],
sources:['Stanford Encyclopedia of Philosophy: Naturalism (overview; verify)','Plantinga, evolutionary argument against naturalism (secondary overview; has critics)','Van Til, Apologetics (1959 syllabus), ch. 4 (read in part; OCR scan)'],
tags:['naturalism','science','miracles','Hume','mind','morality','worldview','Van Til','evolution'],
links:[
{t:'Stanford Encyclopedia: Naturalism (overview)',u:'https://plato.stanford.edu/entries/naturalism/',b:'verify'},
{t:'Evolutionary argument against naturalism (overview)',u:'https://en.wikipedia.org/wiki/Evolutionary_argument_against_naturalism',b:'verify'},
{t:'Transcendental argument (overview, includes critics)',u:'https://en.wikipedia.org/wiki/Transcendental_argument_for_the_existence_of_God',b:'verify'}]},

{id:'ism-agnosticism',title:'Agnosticism: Understanding and Answering It',module:'apologetics',
summary:'The different meanings of agnosticism, why “nobody can know” is a large claim, and how to talk gently with people who are unsure, busy, or humble.',
passages:['Romans 1:19–20','Acts 17:27','John 7:17','Matthew 11:28–30'],
sections:[
{heading:'What it claims',body:'Agnosticism says one cannot know, or has not yet been shown enough to know, whether God exists. Two things should be kept apart: “I don’t know” (a personal report) and “no one can know” (a claim about everyone). The word was coined in the nineteenth century, and the Stanford entry covers the definitions (secondary source).'},
{heading:'Why people hold it',body:'Reasons include a sense of humility, reluctance to commit, hurt from religion, a high standard for evidence, a belief that God is unknowable, or simply being busy. Some are very open, and some are avoiding the question. Treat each person as a person.'},
{heading:'What Scripture says',body:'Romans 1:19–20 says what can be known about God is plain to all. Acts 17:27 says God made the nations so they would seek Him, and He is not far from each of us. John 7:17 links knowing with willingness to do God’s will. Matthew 11:28 is Christ’s invitation to the weary.'},
{heading:'The presuppositional approach (Van Til)',body:'Van Til’s Apologetics syllabus (ch. 5) says popular agnostics demand to be shown by reason alone, while great non-Christian thinkers admit they depend on others who know more. He also holds that the unbeliever suppresses a knowledge of God (ch. 3). That is a theological claim; in conversation, start with questions, not with a verdict. If someone says God is unknowable, ask how he knows that.'},
{heading:'Common objections and fair replies',body:'“Nobody can know”: ask how that is known. “Not enough evidence”: ask what counts and who sets the standard. “God is unknowable”: grant that He is incomprehensible, but distinguish true from exhaustive knowledge. “I’m open, show me”: take it at face value; invite him to read a Gospel. “Agnosticism is humble”: affirm humility; ask whether it requires having no convictions. “I’ll decide later”: say it once, kindly, and keep the friendship.'},
{heading:'Mistakes to avoid',body:'Do not call agnostics cowards or fence-sitters, do not use fear as a lever, do not accuse of insincerity, and do not demand a decision. Do not claim to have a proof that removes all doubt. Persuasion is God’s work (John 6:44).'},
practice('Agnosticism')],
sources:['Stanford Encyclopedia: Atheism and Agnosticism (definitions; secondary)','Van Til, Apologetics (1959 syllabus), chs. 3 and 5 (read in part; OCR scan)'],
tags:['agnosticism','worldview','unknowable','evidence','Van Til','apologetics','humility'],
links:[
{t:'Stanford Encyclopedia: Atheism and Agnosticism',u:'https://plato.stanford.edu/entries/atheism-agnosticism/',b:'secondary'}]}
];
