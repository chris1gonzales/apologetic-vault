import {useEffect,useState} from 'react';
import {useUrlTab} from './urlState';
import {bibleHubUrl} from './bibleLink';
import './ntMethod.css';
import './synopticq.css';
type B='checked'|'secondary'|'verify'|'advocate';
const lab=(b:B)=>b==='checked'?'Checked':b==='secondary'?'Secondary only':b==='advocate'?'Advocate':'Verify';
const Badge=({b}:{b:B})=><span className={'ntm-badge ntm-'+b}>{lab(b)}</span>;
export type Item={id:string;t:string;b:B;body:string[];note?:string;refs?:string[]};

// ---------- DATA ----------
export const dataItems:Item[]=[
{id:'d-what',t:'What the Synoptic Problem is',b:'secondary',body:[
'Matthew, Mark and Luke are called the Synoptic Gospels because they can be read side by side and share a common outline. They also agree, often word for word in the Greek, in many passages. They also differ in order, wording and content. The Synoptic Problem asks how to account for both the agreements and the differences.',
'Luke himself says that many had undertaken to draw up an account and that he followed things carefully from the first (Luke 1:1–4). The question of sources is therefore one the Gospel writers themselves raise, and it can be asked with reverence for the text.'],
note:'The problem is about literary relationships among the Gospels. It does not ask whether they are true. Scripture’s authority does not wait on the answer (1689 1.4).'},
{id:'d-triple',t:'Triple tradition',b:'secondary',body:[
'Material found in all three Gospels, such as the baptism of Jesus, the healing of the paralytic and the passion narrative. Matthew and Mark, and Luke and Mark, usually follow the same order of events. The three rarely agree in order against Mark. This pattern is why Mark is often called the middle term.'],
note:'Kloppenborg (Q, the Earliest Gospel, 2008, pp. 12 and 20; read) argues from close verbal agreement, shared sequence, and this “Mark in the middle” pattern. Goodacre agrees that the pattern fits Markan priority and adds that it fits any hypothesis with Mark as the middle term.'},
{id:'d-double',t:'Double tradition',b:'secondary',body:[
'Material shared by Matthew and Luke but absent from Mark, mostly sayings. Kloppenborg puts the reconstructed Q at about 4,500 words, or about 260 verses (International Q Project text; Q, the Earliest Gospel, pp. 2 and 53). Goodacre puts the double tradition at roughly 200 to 250 verses, so the two counts are close. Some of it is nearly identical in Greek. In John the Baptist’s warning (Matthew 3:7–10; Luke 3:7–9) Matthew has 76 Greek words and Luke 72, and 61 are shared, about 80 and 85 percent (Kloppenborg, p. 12). Some of it is arranged very differently in the two Gospels.',
'This is the material usually assigned to Q. It is the only data on which the Q hypothesis rests.'],
note:'The Kloppenborg figures and the word counts were read in his book. Goodacre’s figure is as reported in his 2001 book. Check the counts against a synopsis before citing them.'},
{id:'d-special',t:'Special Matthew and special Luke',b:'secondary',body:[
'Material found in only one Gospel, often labeled M (Matthew) and L (Luke). The infancy narratives, many parables, and the Matthean additions inside Markan stories belong here. Each Gospel’s special material is part of what the theories must explain.']},
{id:'d-minor',t:'The minor agreements',b:'secondary',body:[
'Small places where Matthew and Luke agree with each other against Mark in a triple-tradition passage. The best-known example is the mocking scene in the passion, where both add the question “Who is it that struck you?” (Matthew 26:68; Luke 22:64). The Two-Source Hypothesis has to explain these as coincidence, shared editing habits, or later copyists. Hypotheses that allow Luke to know Matthew explain them directly.'],
note:'Kirby (a defender of Q) calls these the most serious objection to Q. Goodacre notes that Neirynck has answered the best examples and that some scholars find the agreements too minor to matter.'}
];

// ---------- SOLUTIONS ----------
export const solutionItems:Item[]=[
{id:'s-2sh',t:'Two-Source Hypothesis (2SH)',b:'secondary',body:[
'Mark was written first. Matthew and Luke each used Mark and each used a second source, Q, which is lost and independent of both. Q is not a manuscript. It is reconstructed from the double tradition. The two-source hypothesis developed in the nineteenth century, and Britannica names Holtzmann (1863) and Weiss (1887–88) among its early formulators.',
'Holders: Streeter gave it its classic form. Kloppenborg, Tuckett, Fitzmyer, Evans and others defend it today. Among evangelicals, Strickland shows that Warfield, Vos, A. T. Robertson and Scroggie accepted it early in the twentieth century, and Blomberg judges that on the whole Q remains preferable to its competitors.',
'Main objections: the minor agreements, the Mark–Q overlaps, and the need for a document that no one in antiquity names.']},
{id:'s-farrer',t:'Farrer hypothesis (also Farrer–Goulder, Mark without Q)',b:'secondary',body:[
'Mark was written first. Matthew used Mark. Luke used both Mark and Matthew. No Q is needed. The double tradition is what Luke took from Matthew. It was proposed by Austin Farrer in 1955 (“On Dispensing with Q”) and was developed by Michael Goulder and Mark Goodacre.',
'Its main appeal is economy. Farrer argued that Q is a unique, unattested document, and that postulating it offends the principle of economy in explanation (his essay, p. 58). To dispense with Q, he said, one needs only an intelligible account of Luke’s use of Matthew, not a rival theory (p. 66). Kloppenborg, who defends Q, grants that the view joins Markan priority with the simplicity of needing no hypothetical document (Q, the Earliest Gospel, p. 28). The essay is in D. E. Nineham, ed., Studies in the Gospels: Essays in Memory of R. H. Lightfoot (Oxford: Blackwell, 1955), pp. 55–88.',
'Main objections: Fitzmyer’s question of why Luke would break up Matthew’s sermons and rarely keep a saying in Matthew’s setting, and why Luke would pass over Matthew’s additions to Mark. Goodacre has answered each of these. Watson says the matter is open until both procedures are reconstructed in full.'],
note:'Farrer’s essay was read in full text on Goodacre’s site (markgoodacre.org/Q/farrer.htm, reproduced with permission). The objections are reported second hand from Goodacre, The Synoptic Problem: A Way Through the Maze (2001, open at archive.org), whose preface favours the Farrer theory.'},
{id:'s-matthean-post',t:'Matthean posteriority (Mark → Luke → Matthew)',b:'verify',body:[
'A variant that accepts Markan priority but has Matthew using Luke rather than the reverse. Garrow (2023) argues that once Luke’s use of Q is dropped, the simple solutions reduce to two: Luke used Matthew, or Matthew used Luke. I read an excerpt only.']},
{id:'s-griesbach',t:'Two-Gospel (Griesbach) hypothesis',b:'secondary',body:[
'Matthew was written first, Luke used Matthew, and Mark drew on both. It was first put forward by Henry Owen in 1764 and is named for Johann Jakob Griesbach, who adopted it at the end of the eighteenth century (Tuckett, Cambridge book summary). Griesbach accepted Augustine’s view that Luke used Matthew but placed Mark after Luke (Cambridge, New Testament Studies abstract). William Farmer revived it with The Synoptic Problem: A Critical Analysis (1964). David Peabody defends it in Four Views.',
'Strength: it explains the minor agreements and needs no Q. Weakness: it must explain why Mark would omit nearly all the double tradition. Bigg (c. 1980) found that Farmer’s view raises serious problems of its own, especially in the parable of the mustard seed. Blomberg makes the same point about Mark omitting Q material.']},
{id:'s-aug',t:'Augustinian hypothesis (Matthew → Mark → Luke)',b:'secondary',body:[
'The order of the church fathers’ reports. Matthew wrote first, Mark followed and used Matthew, and Luke used both. Strickland’s survey of early orthodox Protestant and evangelical scholars finds that conservative views before the twentieth century were first independence of the Gospels and then this view. He concludes that evangelicals have never had a single orthodox solution.',
'Derickson (TMSJ 2003) defends Matthean priority and apostolic authorship as an evangelical boundary. His piece is an advocate and is labeled so below.']},
{id:'s-oral',t:'Orality and memory',b:'secondary',body:[
'The agreements and differences reflect oral transmission, in which stability and variation are both normal. Dunn argues that the literary paradigm, including a clearly delineated Q document, is too restrictive. Rainer Riesner defends an orality and memory view in the Four Views volume.',
'Replies: Gerhardsson argues that even Dunn’s orality model fails to account for how the tradition was kept. Bigg (c. 1980) concluded that the oral explanation of Q was no longer credible. Kirby calls an oral-tradition explanation of the verbal agreement ad hoc.'],
note:'Dunn and Gerhardsson were read from abstracts only. Riesner’s chapter was not read.'}
];

// ---------- FOR Q ----------
export const forItems:Item[]=[
{id:'f-order',t:'Luke would not have wrecked Matthew’s sermons',b:'advocate',body:[
'Fitzmyer and Streeter ask why Luke, having Matthew, would break up the Sermon on the Mount and scatter its parts. Taylor split Matthew’s material into six sections and argued that each section’s content runs in Luke’s order, which suggests Matthew rearranged Q.',
'Reply: Goodacre argues that this rests on a value judgment that Matthew’s order is better. Luke condenses and redistributes Mark’s parable chapter, so reworking Matthew’s discourses would not be out of character. Watson adds that Luke would not have treated the Sermon on the Mount as a fixed unit.'],
note:'Source for the argument: Kirby’s summary, Bigg, and Goodacre’s presentation in Chapter 5. These are the case for Q as its defenders and a critic state it.'},
{id:'f-additions',t:'Luke never adopts Matthew’s additions to Mark',b:'advocate',body:[
'In several Markan stories Matthew adds material (Peter’s commission, Peter walking on water, the Matthean Son of David and fulfillment formulas). Luke has none of them. Bradby, Fitzmyer and Stein argue that a reader with Matthew in hand would have taken them.',
'Reply: Goodacre says the examples are weak. Matthew 14:28–31 belongs to a story Luke omits, and Luke’s reduced portrait of Peter fits his omission of Matthew’s Petrine additions. He also argues the objection never counts the places where Luke does follow Matthew’s modified wording, because those are filed as Mark–Q overlap.']},
{id:'f-alt',t:'Alternating primitivity',b:'advocate',body:[
'In some sayings Luke seems older (“finger of God” in Luke 11:20). In others Matthew seems older (the more fully developed Beatitudes and Lord’s Prayer are Matthew’s). Tuckett and Kirby argue this pattern fits two Gospels drawing independently on a shared source.',
'Reply: Goodacre says Luke’s style is hard to judge and that an “un-Lukan” wording is not the same as a “pre-Lukan” one. He gives reasons why Luke may have dropped Matthew’s “in spirit” and “righteousness.” Watson endorses alternating primitivity as a possible decisive test between the two hypotheses.']},
{id:'f-context',t:'The same saying is never placed in the same Markan context',b:'advocate',body:[
'Streeter and Fitzmyer argue that if Luke copied Matthew, he deliberately moved each saying out of its fitting setting, which they call implausible.',
'Reply: Goodacre says Streeter misdescribes the process, since Luke rarely places double-tradition material in Markan contexts at all, and that Luke’s narrative design is coherent. He points to the stress on orderly writing in Luke’s preface (Luke 1:1–4).']},
{id:'f-infancy',t:'Luke does not harmonize with Matthew’s infancy and resurrection accounts',b:'advocate',body:[
'Raymond Brown notes that the two infancy accounts conflict on how Joseph and Mary learn of the birth, where the family lives, the census, and the genealogies. The resurrection accounts and the death of Judas also diverge. Luke never tries to reconcile them, which is hard to explain if he had read Matthew.',
'Reply: Goodacre argues that Luke knows Matthew’s birth narrative (he points to a shared sentence at Matthew 1:21 and Luke 1:31) and that knowing a source is not the same as following it.']},
{id:'f-doublets',t:'Doublets',b:'secondary',body:[
'Kümmel argues that sayings appearing twice in Matthew and Luke, once in a Markan setting and once in a Q-only setting, show a second source beside Mark. Luke’s sending out of the disciples twice (Luke 9 and 10) is the standard example.'],
note:'Reported by Kirby. Not independently checked.'},
{id:'f-evangelical',t:'The evangelical case: Q is a reasonable source with a high Christology',b:'checked',body:[
'Strickland’s survey shows that Warfield, Vos, Robertson and Scroggie accepted the Two-Source Hypothesis as a scientific conclusion that gave an early source for the life of Jesus with a high view of Christ. Blomberg (Themelios, mid-1980s) judges that on the whole Q remains preferable to its competitors, notes that Luke’s breaking up of Matthew’s discourses is not well explained, and says Griesbach has not explained why Mark would omit the Q material.',
'Hurtado accepts that Q was a real, Greek, written text that Matthew and Luke both used. He rejects the labels and inferences that have grown up around it (see the Q Gospel tab).']},
{id:'f-kloppenborg',t:'Kloppenborg’s own case',b:'checked',body:[
'Kloppenborg’s Q, the Earliest Gospel (2008) says Q is posited from logical necessity (p. 2). Mark stands in the middle of Matthew and Luke in wording and order, and Mark served as a source for both. The material Matthew and Luke share, which they did not take from Mark, then needs its own source (pp. 20–21). He puts it at about 4,500 words (pp. 2, 12, 53).',
'On the Farrer view, he writes that it joins Markan priority with the simplicity of needing no hypothetical document (p. 28). His reply is that Luke would have had to lift every shared saying out of the setting Matthew gave it. Goodacre’s suggestion that Luke knew Mark long before he found Matthew is, he says, speculation with no direct evidence behind it (p. 29 and note 16). He offers the mustard seed (Matthew 17:20b; Luke 17:6) and the twelve thrones (Matthew 19:28; Luke 22:28–30) as places where Goodacre’s explanation begins to come apart (p. 30). For the full critique he points to his New Testament Studies article of 2003 (49/2, pp. 210–36).'],
note:'Checked: the whole book was read (pages are the book’s own).'},
{id:'f-kloppenborg-nts',t:'Points not found in his book',b:'verify',body:[
'Earlier versions of this page said Kloppenborg agrees that Luke’s rearrangement of Matthew would show as much skill as Matthew’s, calls assumptions about Luke’s aesthetics open to challenge, and says Goodacre’s Matthean-influence claim for Luke 3–7 undermines the case against Q. None of this was found in Q, the Earliest Gospel. It was taken from a chapter-one preview and probably belongs to his 2003 article. Treat it as unconfirmed.'],
note:'Verify. Needs Kloppenborg, “On Dispensing with Q? Goodacre on the Relation of Luke to Matthew,” NTS 49/2 (2003) 210–36 (only the abstract was seen).'},
{id:'f-winkle',t:'A reviewer on Goodacre’s book',b:'secondary',body:[
'Ross E. Winkle, reviewing Goodacre’s The Case Against Q (2002), notes that the idea that Luke had Mark for much longer than Matthew starts as “we might theorize” and, a page later, is treated as a conclusion (pp. 89–90). Goodacre himself says that Luke’s use of Matthew explains the data as well as Q does (p. 97), not better. Winkle concludes that the evidence can be explained more than one way.'],
note:'Secondary: a reviewer’s account. The journal is not named on the pages seen, and Goodacre’s book itself was not read.'}
];

// ---------- AGAINST Q ----------
export const againstItems:Item[]=[
{id:'a-priority',t:'Marcan priority is not the same as the Two-Source Theory',b:'checked',body:[
'Goodacre (“A Monopoly on Marcan Priority?”) argues that scholars often treat Marcan priority and the Two-Source Theory as identical, or argue for Q by arguing for Mark’s priority. He lists five fallacies. The Farrer hypothesis also holds Markan priority. Defending Mark’s priority therefore says nothing about Q.']},
{id:'a-farrer-case',t:'Goodacre’s case against Q, in order',b:'checked',body:[
'Chapter 6 of The Synoptic Problem rebuts the standard arguments one by one. On order, he says Luke’s rearrangement is consistent with how Luke treats Mark’s discourses. On Matthew’s additions, he says the argument never counts places where Luke follows Matthew’s modified wording, because those are classified as Mark–Q overlap. On special Matthew material, he says the argument is circular, since any Matthean material Luke used would become double tradition.',
'On Q’s distinctive profile, he says isolating the double tradition creates the profile by design. On redaction criticism, he says its success mostly supports Markan priority, and that Q is reconstructed by the same method, so the argument is circular.'],
note:'Read through a summarizing reader from the public-domain archive.org text. Check page numbers (pp. 122–161) against the book.'},
{id:'a-direct',t:'Direct evidence that Luke used Matthew',b:'checked',body:[
'Minor agreements. The mocking scene in the passion is a strong case, since Q has no passion narrative.',
'Mark–Q overlap. In the John the Baptist material, the double tradition shares verbatim wording with Mark, including “and fire,” which presupposes Mark’s “holy spirit.” Goodacre reads this as Matthew elaborating Mark and Luke following Matthew.',
'Editorial fatigue. In the Parable of the Pounds Luke begins with ten servants and then drifts into the three-servant story found in Matthew. Goodacre says there are no reverse cases of Matthean fatigue in Q. Another scholar has argued in NTS that the editorial-fatigue argument cannot establish that Q is improbable (title and abstract only).'],
note:'Goodacre concedes the Farrer theory is not beyond doubt, that Neirynck has an answer to some minor agreements, and that Q’s supporters have produced serious studies that do not establish its existence.'},
{id:'a-watson',t:'Watson: the argument against Luke’s use of Matthew has not been tested',b:'checked',body:[
'Watson (NTS 2009) says the arguments for Q have changed little since Streeter and are asserted as though self-evident. Q is verified only if it gives a more plausible account of the double redaction of Mark and Q than the Farrer view gives of Luke’s redaction of Mark and Matthew. He does not advocate an alternative. He notes that Q is a hypothesis, but so is Markan priority, and that dispensing with all hypotheses would send us back to a pre-Augustinian reading of the Gospels as unrelated parallel texts.']},
{id:'a-bigg',t:'The scope of Q cannot be fixed',b:'checked',body:[
'Bigg finds the scope and content of Q indeterminate. He questions redaction-critical reconstructions of Q’s theology as risky and often circular. Ingolfsland makes the same point about Kloppenborg’s methods (see the Q Gospel tab).']},
{id:'a-derickson',t:'Matthean priority as an evangelical boundary (advocate)',b:'advocate',body:[
'Derickson argues that Markan priority requires redaction criticism, which assumes the evangelists altered sources for theological aims, and that this threatens inerrancy. He cites the church fathers’ unanimity that Matthew wrote first and relies on Farnell, Rist, Massaux and Niemelä. He treats Q only briefly, as part of the critical framework that comes with Markan priority.',
'Weigh this as an in-house position. Many of his patristic claims are disputed. He treats redaction criticism as inherently incompatible with inerrancy, which many evangelicals reject. Strickland concludes that evangelicals have never had a single orthodox answer.'],
note:'Read through a summary of the TMSJ article. Farnell and Thomas (The Jesus Crisis) and Linnemann (Is There a Synoptic Problem?) are cited by Derickson and were not read.'}
];

// ---------- Q GOSPEL ----------
export const gospelItems:Item[]=[
{id:'g-claim',t:'The claim: Q as a “sayings gospel” with layers and its own community',b:'secondary',body:[
'Kloppenborg divides Q into Q1 (sapiential speeches), Q2 (prophetic judgment) and Q3 (narrative material such as the temptation story). He treats Q as a transition from Jesus’ preaching to the church’s proclamation and concludes that the Q community held a view of salvation that differed from the passion message. Burton Mack and Marcus Borg popularized it as “the lost gospel.” Smith (Bible and Interpretation) presents Q’s lack of a saving death or resurrection as a serious challenge to the standard story of Christian origins.'],
note:'The layers (Q1, Q2, Q3) are reported from Ingolfsland (JETS 46/2) and Kloppenborg’s HTR footnotes. They are not used in Kloppenborg’s Q, the Earliest Gospel (2008), which was read. There he says Q has no narrative of Jesus’ death or resurrection and that the “Cross on the Hill” was not inevitably the center of every early group’s theology (pp. 73–74). He adds that Q treats Jesus’ fate as part of discipleship but gives his death no saving significance (pp. 83–84). The Formation of Q and Excavating Q were not read.'},
{id:'g-kloppenborg-caution',t:'Kloppenborg’s own limit',b:'verify',body:[
'In the footnotes of his HTR essay, Kloppenborg says that a saying’s place in a literary layer tells us nothing certain about its authenticity or age, and that confusing literary history with tradition history is a mistake. By his own account, the layers are a literary observation. The popular step from “a later layer” to “less authentic” or “a different gospel” is not one he claims.'],
note:'Seen only in footnotes (abstract page). Verify against the article.'},
{id:'g-ingolfsland',t:'Reply: the layers and the competing gospel are not demonstrated',b:'checked',body:[
'Ingolfsland (JETS 46/2, 2003) argues that Kloppenborg has not shown that Q was stratified or that its community held a competing soteriology. His main points: the claim stacks several hypotheses on Q’s existence (he cites the “house of cards” image); Kloppenborg assumes Bultmann’s transition model without proving it, while recent work argues Jesus’ preaching was already messianic; inferring belief from omission is an argument from silence. He offers an analogy: if only 2 Corinthians 10–13 survived, one might wrongly conclude Paul knew nothing of the atonement.',
'On method, he argues that the compositional tools assume the redaction they are meant to prove, that sapiential and prophetic material are not incompatible genres, and that the three case studies (Q 6:36–49, 9:57–62, 10:2–16) can each be read without a break. He grants that Kloppenborg is brilliant and meticulous.'],
note:'Ingolfsland is a critic from within evangelicalism and sets Q’s existence aside, arguing against the stratification instead.'},
{id:'g-hurtado',t:'Reply: Hurtado on Q’s Christology and “community”',b:'checked',body:[
'Hurtado accepts that Q was a real Greek text, widely used. He objects to calling it a gospel and to inferring a separate community or theology from its contents. He says Q’s narrative shape is an artifact of Matthew’s structure. On Kloppenborg’s Christology, he argues (as reported by Schenck, second hand) that it is hard to believe a Q community did not know others saw Jesus’ death as saving; that Q’s silence would need explaining, since it neither rejects nor affirms those views; that Q was meant for wide circulation; and that early texts such as 1 Thessalonians 1:9–10, Romans 1:3–4 and Philippians 2:6–11 each stress different elements, so a text’s selection does not show what its community denied.'],
note:'The blog post was read at source. The five-point critique of Kloppenborg comes from a reviewer’s summary of Hurtado’s Lord Jesus Christ and is Secondary.'},
{id:'g-ehrman',t:'Reply: Ehrman on the passion',b:'checked',body:[
'Ehrman says we cannot even know whether Q had a passion narrative. Our only access to Q is the material Matthew and Luke share but Mark lacks, so the document’s absences are not evidence. A sayings format also does not imply a brief passion account, since sayings are short and a passion narrative is a sequence of events. He is also less sure than many that Q scholars infer that Q downplayed Jesus’ death.'],
note:'Ehrman is not a Christian apologist. He is cited as a critical scholar answering the silence argument.'},
{id:'g-collier',t:'Open question: Q and passion sayings',b:'verify',body:[
'A 2022 SBL Q section abstract (Steven Collier) proposes to challenge the consensus that Q has no passion material. I saw the session program only. The point for this page: even the Q field does not treat Q’s lack of a passion account as settled.']},
{id:'g-orthodoxy',t:'Does a sayings source mean a different gospel?',b:'secondary',body:[
'Some writers say the discovery of the Gospel of Thomas removed an old objection to Q, since a sayings collection was then known to have existed. Goodacre rejects that move: a Q reconstruction has narrative properties, whereas Thomas is a pure sayings collection with no geography or timeline (Christian Century review of his book, excerpt). The Reformed answer does not depend on either side of that point. A source that Matthew or Luke used is not a rival gospel. The Gospels we have are the Scripture God gave.']}
];


// ---------- Q 11:49 STUDY (v3.63) ----------
export const q1149Items:Item[]=[
{id:'q-texts',t:'The two texts',b:'secondary',body:[
'Luke 11:49 (ESV): “Therefore also the Wisdom of God said, ‘I will send them prophets and apostles, some of whom they will kill and persecute.’” Matthew 23:34 (ESV): “Therefore I send you prophets and wise men and scribes, some of whom you will kill and crucify, and some you will flog in your synagogues and persecute from town to town.”',
'The differences: in Luke, Wisdom speaks, the verb is future (“I will send”), the targets are “them,” and the messengers are “prophets and apostles.” In Matthew, Jesus speaks, the verb is present (“I send”), the targets are “you,” and the messengers are “prophets and wise men and scribes.” Luke has “kill and persecute”; Matthew adds “crucify” and “flog in your synagogues.”'],
note:'Read as printed on the ESV passage page and the Bible Hub Luke 11:49 page. The Greek was not compared in this entry. The BSB in the app reads “teachers” where the ESV reads “scribes” in Matthew 23:34. The International Q Project reconstruction (Kloppenborg 2008, p. 135) has Wisdom speaking and reads “prophets and sages,” so “apostles” is not part of that reconstructed wording.',
refs:['Luke 11:49','Luke 11:50','Luke 11:51','Matthew 23:34','Matthew 23:35','Matthew 23:36']},
{id:'q-why',t:'Why scholars call it a Q saying',b:'secondary',body:[
'Both Gospels carry this saying inside the woes against the scribes and Pharisees (Luke 11:39–52; Matthew 23), material that is not in Mark. That is the pattern the Two-Source Hypothesis assigns to Q, and the saying is usually cited as Q 11:49 by Luke’s numbering. Smith (Bible and Interpretation) says Matthew and Luke vary widely from each other in some of this speech, so the wording of Q here is less secure than in other passages.'],
note:'The Pharisee-woes location is shown in the Jesus Seminar parallel layout page (seen in a search excerpt). Smith’s remark was read at his article. Neither source discusses 11:49 by itself.'},
{id:'q-who',t:'Who is speaking: Wisdom or Jesus?',b:'checked',body:[
'This is the main question of the study. Under the Two-Source Hypothesis one of the evangelists changed Q. Kloppenborg (Laval théologique et philosophique 34/2, 1978, p. 130, note 9) argues that it is easier to explain Matthew’s direct “I send,” which puts the saying on Jesus’ lips in the present tense, as an alteration of Q (which would read as Luke does) than to suppose Luke moved the saying from Jesus to Wisdom. He adds that Jesus is not identified with Wisdom here; he is quoting an oracle of Sophia (p. 131, note 12). Singsa (2011, pp. 148–150) agrees: Luke’s “Wisdom said” is generally accepted as original, and Matthew’s change to Jesus as the sender is redactional. The International Q Project text also has Wisdom as the speaker (Kloppenborg, Q, the Earliest Gospel, p. 135).',
'Under the Farrer hypothesis there is no Q, so the question becomes why Luke would have turned Jesus’ direct speech in Matthew into a saying of Wisdom. Either way, the app’s own summary is this: the Luke form puts the words in the mouth of “the Wisdom of God,” and the Matthew form puts them in the mouth of Jesus. Which came first depends on which source theory you hold.'],
note:'Checked: Kloppenborg 1978 was read in full (PDF) and Singsa’s Q 11:49 section was read. This is scholars’ argument under the Two-Source Hypothesis, not a settled fact.'},
{id:'q-whowisdom',t:'What “the Wisdom of God” might refer to',b:'secondary',body:[
'Commentators have proposed more than one reading. Gill’s commentary (seen on a Bible study site) says he takes it to be Christ, who is the wisdom of God, and notes that some have thought a book called “The Wisdom of God” is being cited. Others take it as God’s own wisdom speaking, in the manner of personified Wisdom in Proverbs 8. The Bible Hub commentary page also lists these options.',
'Scripture itself calls Christ “the wisdom of God” (1 Corinthians 1:24, 1:30) and says all the treasures of wisdom are hidden in him (Colossians 2:3).'],
note:'Secondary: commentary excerpts only.',
refs:['Proverbs 8:1','1 Corinthians 1:24','1 Corinthians 1:30','Colossians 2:3']},
{id:'q-wisdomchrist',t:'The “Wisdom Christology” debate',b:'checked',body:[
'Some scholars argue that Q presents Jesus as Wisdom’s envoy or as Wisdom herself, and that Matthew then makes Jesus identify with Wisdom. Singsa’s 2011 thesis treats Q 11:49 (Luke 11:49 // Matthew 23:34a) with Q 7:18–35, 13:34–35, 10:21–22 and 11:31–32 as the Q passages that bear on Wisdom (pp. 139–160). She concludes that Q presents Jesus as Sophia’s envoy, not as Sophia herself, and that Matthew’s move to Jesus as the sender is the Christological step (pp. 148–150).',
'Kloppenborg’s 1978 article reaches a close verdict. In Q 11:49 and 7:35 Jesus is not identified with Wisdom (pp. 130–131). On Q 10:22 he says it would be wrong to speak of an identification, and he calls what is there “reflective mythology” (pp. 146–147). His last line says it was natural for the Q community to speak of Jesus in terms of divine Wisdom itself. In his 2008 book he rejects the claim that this Sophia material drifts toward gnosticism (p. 99).',
'Whether Q presents Jesus as Wisdom is a separate question from whether Q existed. The Q Gospel tab looks at the larger claims.'],
note:'Checked: Singsa’s Q 11:49 section (read through a page reader, in sections; the rest of the thesis was not read) and all of Kloppenborg 1978.'},
{id:'q-reformed',t:'The Reformed point',b:'secondary',body:[
'The doctrine does not depend on how this is settled. If the words are Luke’s “the Wisdom of God said,” they are God’s word through Wisdom, whom Scripture identifies with Christ. If they are Matthew’s “I send,” they are Christ’s own words. Both Gospels are Scripture (2 Timothy 3:16), and the Confession says Scripture is interpreted by Scripture (1689 1.9). Do not build a doctrine on a reconstructed Q wording, and do not use Luke’s wording to say Christ is a mere created wisdom figure.',
'This entry does not decide the source question. It lays out the readings and leaves the matter open.'],
refs:['2 Timothy 3:16','Luke 24:44']}
];

// ---------- Q PASSAGE INDEX (v3.63) ----------
export type QRow={id:string;t:string;luke:string;matt:string;b:B;note:string};
export const qPassages:QRow[]=[
{id:'qp-beat',t:'The Beatitudes',luke:'Luke 6:20–23',matt:'Matthew 5:3–12',b:'secondary',note:'Smith (Bible and Interpretation) says the Beatitudes come from Q. Matthew has more beatitudes and “poor in spirit”; Luke has “Blessed are you poor.”'},
{id:'qp-prayer',t:'The Lord’s Prayer',luke:'Luke 11:2–4',matt:'Matthew 6:9–13',b:'secondary',note:'Smith says it comes from Q. The wording differs; Matthew’s form is longer.'},
{id:'qp-cent',t:'The centurion’s servant',luke:'Luke 7:1–10',matt:'Matthew 8:5–13',b:'secondary',note:'Smith lists it as narrative in Q. It is one of the few stories in the double tradition.'},
{id:'qp-wisdom735',t:'Wisdom vindicated by her children',luke:'Luke 7:31–35',matt:'Matthew 11:16–19',b:'secondary',note:'The saying ends “by all her children” in Luke and “by her deeds” in Matthew. Seen in Smith, the SCU Q handout and a Brepols abstract.'},
{id:'qp-thanks',t:'Thanksgiving to the Father, “no one knows the Son”',luke:'Luke 10:21–22',matt:'Matthew 11:25–27',b:'secondary',note:'Often compared with John’s language. Seen in the SCU Q handout and a Patheos post.'},
{id:'qp-woes',t:'Woes against the Pharisees and scribes',luke:'Luke 11:39–52',matt:'Matthew 23:1–36',b:'secondary',note:'Smith says the wording and structure are only basically similar and the two sometimes vary widely. See the 11:49 tab for one saying inside it.'},
{id:'qp-1149',t:'“The Wisdom of God said” (Q 11:49–51)',luke:'Luke 11:49–51',matt:'Matthew 23:34–36',b:'secondary',note:'See the Q 11:49 tab.'},
{id:'qp-jonah',t:'The sign of Jonah and the queen of the South',luke:'Luke 11:29–32',matt:'Matthew 12:38–42',b:'verify',note:'Singsa lists Q 11:31–32 as Luke 11:31–32 // Matthew 12:41–42. The whole block was not checked against a source.'},
{id:'qp-lament',t:'Lament over Jerusalem',luke:'Luke 13:34–35',matt:'Matthew 23:37–39',b:'secondary',note:'Listed as Q 13:34–35 in Singsa’s contents list (seen in a search excerpt).'},
{id:'qp-seed',t:'The mustard seed and the leaven',luke:'Luke 13:18–21',matt:'Matthew 13:31–33',b:'secondary',note:'Listed in the SCU Q handout (seen in a search excerpt). Mark also has a mustard-seed parable, so this is partly triple tradition.'},
{id:'qp-sheep',t:'The lost sheep',luke:'Luke 15:4–7',matt:'Matthew 18:12–14',b:'verify',note:'A common double-tradition example. No source on this list was read for it.'},
{id:'qp-masters',t:'Two masters',luke:'Luke 16:13',matt:'Matthew 6:24',b:'verify',note:'A common double-tradition example. No source on this list was read for it.'}
];

// ---------- REFORMED ----------
export const reformedItems:Item[]=[
{id:'r-authority',t:'Scripture’s authority does not wait on a source theory',b:'secondary',body:[
'The Confession teaches that the authority of Scripture depends on God, its author, and not on any man or church (1689 1.4). It also says Scripture is to be tested by Scripture itself (1689 1.9). None of the hypotheses above alters what the four Gospels are or what they teach.',
'The Confession does not require any one solution. Strickland’s survey agrees that there has never been a single orthodox or evangelical solution to the Synoptic Problem.'],
refs:['Luke 1:1–4','2 Timothy 3:16','2 Peter 1:21']},
{id:'r-sources',t:'A writer using sources is not a threat to inspiration',b:'secondary',body:[
'Luke tells us he investigated and arranged his material (Luke 1:1–4). Paul quotes Greek poets (Acts 17:28) and Jude cites other writings (Jude 14). Inspiration does not rule out the use of sources. It guarantees the result, not the absence of the writers’ labor. This is why Reformed scholars on both sides can hold different source theories without disagreeing about inerrancy.',
'The caution from Derickson’s side is worth hearing: a method that assumes the evangelists freely altered the facts for their own purposes would be a different matter. That is a question about the critic’s presuppositions, not about whether Matthew or Luke used a source.']},
{id:'r-presup',t:'The presuppositional point',b:'secondary',body:[
'Popular “lost gospel” versions present a reconstructed text as the real Jesus and the canonical Gospels as a later cover-up. That assumes the very thing in dispute: that Scripture is not God’s word, and that a critic can recover what is behind it. The answer is not to bury the data. It is to state the data fairly, show that the hypothesis is a hypothesis, and show that the strongest claims about Q’s community rest on silence and stacked assumptions (Ingolfsland, Hurtado, Ehrman).',
'Do not hang a doctrine on Q. Do not hang a doctrine against it either.']},
{id:'r-use',t:'How to use this page in a conversation',b:'secondary',body:[
'Grant what is true: the Synoptic Gospels are closely related, and Mark has a good claim to being first. Ask which hypothesis the person means. Ask what the claim about Q’s silence assumes. Press the difference between “Q is a reasonable source theory” and “Q was a rival gospel.” Take the person to Luke 1:1–4 and to the cross and resurrection in all four Gospels.']}
];

// ---------- SOURCES ----------
export const sources:{t:string;u?:string;b:B;r:string}[]=[
{t:'ESV: Luke 11:49–51 and Matthew 23:34–36 (esv.org)',u:'https://www.esv.org/Lk11.49-51%3BMt23.34-36',b:'secondary',r:'Read the passage text in a search excerpt. Used for the wording of both texts in the 11:49 tab.'},
{t:'Bible Hub: Luke 11:49 and its commentary page',u:'https://biblehub.com/luke/11-49.htm',b:'secondary',r:'Read in a search excerpt: translations of Luke 11:49 and commentary notes on who “the wisdom of God” is. Not read in full.'},
{t:'Gill, Exposition on Luke 11:49 (via Bible Study Tools)',u:'https://www.biblestudytools.com/nirv/luke/11-49.html',b:'secondary',r:'Excerpt read. Gill takes the Wisdom of God to be Christ and notes a view that a book of that name is cited.'},
{t:'Kloppenborg, “Wisdom Christology in Q,” Laval théologique et philosophique 34/2 (1978) 129–147',u:'https://doi.org/10.7202/705665ar',b:'checked',r:'Read in full (20 pages, PDF supplied). Note 9 on p. 130: Matthew’s “I send” is the alteration of Q. p. 131 and note 12: Jesus is not identified with Wisdom in Q 11:49 or 7:35. pp. 146–147: no identification in Q 10:22; “reflective mythology.”'},
{t:'Singsa, “Matthew’s Wisdom Christology in its Jewish and Early Christian Contexts” (ACU thesis, 2011)',u:'https://acuresearchbank.acu.edu.au/download/4a38ca8a7db3927618a540b2b191534eb5266ccd9eca3ef1976046c6f58da869/1345031/Singsa_2011_Matthews_wisdom_christology_in_its_jewish.pdf',b:'checked',r:'Q 11:49 section read (pp. 148–150): she holds Luke’s “Wisdom said” original and Matthew’s change redactional. Read through a page reader in sections; the whole thesis was not read.'},
{t:'Santa Clara University handout of Q passages (Murphy, SCTR 026)',u:'https://webpages.scu.edu/ftp/cmurphy/courses/sctr026/texts/q_passages.pdf',b:'secondary',r:'Seen in a search excerpt. Lists Q 13:18–21, 10:21–22 and 7:35 parallels, with a note that Luke is usually thought closer to Q. Not read in full.'},
{t:'Jesus Seminar parallel layout of the Pharisee woes (virtualreligion.net)',u:'https://virtualreligion.net/forum/RLQ/q_pharisees.html',b:'advocate',r:'Seen in a search excerpt. A Q-theory site. It shows Luke 11:49 and Matthew 23:34 side by side inside the woes and says both authors rearranged a shared list.'},
{t:'Strickland, “When (and How) English-speaking Evangelicals Embraced Q,” Themelios 43/1',u:'https://www.thegospelcoalition.org/themelios/article/when-and-how-english-speaking-evangelicals-embraced-q/',b:'checked',r:'Read in full. Early evangelical acceptance of the 2SH; no single orthodox solution; he prefers Farrer.'},
{t:'Blomberg, Themelios 12/2 (mid-1980s)',b:'checked',r:'Read in full. Q preferable to its competitors on the whole; Luke’s reordering of Matthew’s discourses not well explained; Griesbach has not explained Mark omitting Q material. No link kept.'},
{t:'Bigg, “The Q Debate since 1955,” Themelios 6/2 (c. 1980; date not shown)',u:'https://www.thegospelcoalition.org/themelios/article/the-q-debate-since-1955/',b:'checked',r:'Read through a summary of the page. Arguments for (Kümmel, Taylor, Fitzmyer) and against (Farrer, Downing, Sanders, Farmer); Bigg’s own assessment.'},
{t:'Goodacre, The Synoptic Problem: A Way through the Maze (2001), chapters 5–7',u:'https://archive.org/stream/synopticproblemw00good/synopticproblemw00good_djvu.txt',b:'checked',r:'Public-domain full text; read through a summarizing reader. Check page numbers against the book.'},
{t:'Goodacre, “A Monopoly on Marcan Priority? Fallacies at the Heart of Q”',u:'https://dukespace.lib.duke.edu/server/api/core/bitstreams/46c0f6ae-ec7c-46cf-b3e5-420e76d3a974/content',b:'checked',r:'Read in full. Five fallacies; Marcan priority is not the same as the Two-Source Theory.'},
{t:'Goodacre, The Case Against Q (2002)',u:'https://scholars.duke.edu/publication/965889',b:'verify',r:'Publisher abstract only. The book was not read.'},
{t:'Watson, “Q as Hypothesis: A Study in Methodology,” NTS 55 (2009) 397–415',u:'https://durham-repository.worktribe.com/OutputFile/1521769',b:'checked',r:'Read in full. Methodological; he does not advocate an alternative.'},
{t:'Ingolfsland, “Kloppenborg’s Stratification of Q,” JETS 46/2 (2003) 217–232',u:'https://etsjets.org/wp-content/uploads/2010/06/files_JETS-PDFs_46_46-2_46-2-pp217-232_JETS.pdf',b:'checked',r:'Read in full. Critique of stratification and of the “competing gospel” inference.'},
{t:'Hurtado, “Q and Christian Origins: Reflections on Kloppenborg’s Visit” (2010)',u:'https://www.christianorigins.div.ed.ac.uk/2010/12/09/q-and-christian-origins-reflections-on-kloppenborgs-visit/',b:'checked',r:'Read at source. Accepts Q as a real Greek text; objects to “gospel” and to community inferences.'},
{t:'Schenck, review of Hurtado, Lord Jesus Christ, ch. 4',u:'https://kenschenck.blogspot.com/2008/08/friday-review-hurtado-7-chapter-4-part.html',b:'secondary',r:'A reviewer’s summary of Hurtado’s five replies to Kloppenborg. Hurtado’s book was not read.'},
{t:'Ehrman, blog post on Q and the passion',u:'https://ehrmanblog.org/?p=8591',b:'checked',r:'Read at source. We cannot know whether Q had a passion narrative.'},
{t:'Kirby, “The Existence of Q” (Early Christian Writings)',u:'https://earlychristianwritings.com/q-exist.html',b:'advocate',r:'Read in full. A defender’s list of nine arguments against Farrer–Goulder, with sources named. Advocate summary; verify each claim in the works cited.'},
{t:'Smith, “The Trouble with Q,” Bible and Interpretation',u:'https://bibleinterp.arizona.edu/opeds/smi368026',b:'advocate',r:'Read in full. Argues Q’s content challenges the standard account of Christian origins.'},
{t:'Derickson, “Matthean Priority/Authorship and Evangelicalism’s Boundary,” TMSJ 14/1 (2003)',u:'https://media.corban.edu/hydra/media/files/2019/09/09/tmsmatthean-priorityauthorship-and-evangelicalisms-boundary.pdf',b:'advocate',r:'Read through a summary. An advocate for Matthean priority. His patristic claims are disputed.'},
{t:'Kloppenborg, Q, the Earliest Gospel (Westminster John Knox, 2008)',b:'checked',r:'Read in full (178 pages, PDF supplied; print source, no link). Used for pp. 2, 12, 20, 28–30, 53, 73–74, 83–84, 99 and 135.'},
{t:'Kloppenborg, “On Dispensing with Q? Goodacre on the Relation of Luke to Matthew,” NTS (2003)',u:'https://www.cambridge.org/core/journals/new-testament-studies/article/abs/on-dispensing-with-q-goodacre-on-the-relation-of-luke-to-matthew/AC49CBE35C69BE06CC41707C82F237FF',b:'verify',r:'Abstract only.'},
{t:'Kloppenborg, “The Sayings Gospel Q and the Quest of the Historical Jesus,” HTR',u:'https://www.cambridge.org/core/product/F1B4F83F7BF7D336C3F1139E2A18FBE5',b:'verify',r:'Abstract and footnotes only.'},
{t:'Kloppenborg, The Formation of Q (1987) and Excavating Q (2000)',u:'https://archive.org/details/excavatingqhisto0000klop',b:'verify',r:'Not read. Both are access-restricted on archive.org (borrow only). The primary case for the layers is therefore reported second hand.'},
{t:'Dunn, “Altering the Default Setting,” NTS 49 (2003); Gerhardsson, NTS (2005)',u:'https://www.cambridge.org/core/product/839C40D71DB348907B809F1AF740AF33',b:'verify',r:'Abstracts only.'},
{t:'Garrow, “Gnats, Camels and Matthew’s Use of Luke” (2023)',u:'https://eprints.whiterose.ac.uk/id/eprint/230757/1/garrow-2023-gnats-camels-and-matthew-s-use-of-luke.pdf',b:'verify',r:'Excerpt only.'},
{t:'Porter and Dyer (eds.), The Synoptic Problem: Four Views (Baker)',u:'https://bakerpublishinggroup.com/books/the-synoptic-problem/348490',b:'verify',r:'Publisher’s listing only: Evans (2SH), Goodacre (Farrer), Peabody (Two-Gospel), Riesner (orality). Not read.'},
{t:'Britannica: The Synoptic problem',u:'https://www.britannica.com/topic/biblical-literature/The-Synoptic-problem',b:'secondary',r:'Excerpt read. Names Holtzmann (1863) and Weiss (1887–88) for the two-source hypothesis as the generally accepted solution.'},
{t:'Farrer, “On Dispensing with Q” (1955), full text on markgoodacre.org',u:'https://markgoodacre.org/Q/farrer.htm',b:'checked',r:'Read at the source (reproduced with permission). Publication: Nineham, ed., Studies in the Gospels, Blackwell 1955, pp. 55–88. The economy argument is on pp. 58, 61–62 and 66.'},
{t:'Winkle, review of Goodacre, The Case Against Q (Trinity Press, 2002)',b:'secondary',r:'Four-page review (journal not named on the pages seen). Used for Goodacre pp. 89–90 and 97. The book itself was not read.'},
{t:'Tuckett, The Revival of the Griesbach Hypothesis (Cambridge), part I summary',u:'https://cambridge.org/core/books/revival-griesbach-hypothes/some-aspects-of-the-history-of-the-study-of-the-synoptic-problem/03916DAD3D37046164F5011FB4080B81',b:'secondary',r:'Summary read: Owen 1764; Griesbach at the end of the eighteenth century; Farmer’s 1964 book.'},
{t:'Goodacre, The Synoptic Problem: A Way Through the Maze (2001)',u:'https://archive.org/stream/synopticproblemw00good/synopticproblemw00good_djvu.txt',b:'secondary',r:'Public-domain full text, opened in part: double tradition about 200–250 verses (ch. 2); describes the Farrer theory (Markan priority, Luke knew Matthew, no Q). Advocate for Farrer.'}
];

const TABS=['data','solutions','for','against','gospel','passages','q1149','reformed','sources'] as const;
type Tab=typeof TABS[number];
const NAMES:Record<Tab,string>={data:'The data',solutions:'Solutions',for:'For Q',against:'Against Q',gospel:'“Q Gospel” claims',passages:'Q passages',q1149:'Q 11:49',reformed:'Reformed view',sources:'Sources'};
export const synopticSearch={q1149Items,qPassages,dataItems,solutionItems,forItems,againstItems,gospelItems,reformedItems,sources};

type Corp=Record<string,string[][]>;
let bsbCache:Corp|null=null;
async function loadBsb(){if(bsbCache)return bsbCache;const r=await fetch('/corpus/bsb.json');if(!r.ok)throw Error('HTTP '+r.status);return bsbCache=await r.json()}
function bsbRange(c:Corp|null,ref:string):{v:string;t:string}[]{
if(!c)return[];const m=ref.match(/^(\d?\s?[A-Za-z]+) (\d+):(\d+)(?:–(?:(\d+):)?(\d+))?$/);if(!m)return[];
const book=m[1],ch=+m[2],a=+m[3];const ch2=m[4]?+m[4]:ch;const b=m[5]?+m[5]:a;const bk=c[book];if(!bk)return[];
const out:{v:string;t:string}[]=[];for(let cc=ch;cc<=ch2;cc++){const cv=bk[cc-1]||[];const s=cc===ch?a:1;const e=cc===ch2?b:cv.length;for(let v=s;v<=e;v++)if(cv[v-1])out.push({v:(ch2!==ch?cc+':':'')+v,t:cv[v-1]})}
return out}
const Col=({title,ref_,c}:{title:string;ref_:string;c:Corp|null})=>{const rows=bsbRange(c,ref_);const u=bibleHubUrl(ref_);return <div className="q-col"><h4>{title}: {ref_}{u&&<> <a href={u} target="_blank" rel="noopener noreferrer">NASB ↗</a></>}</h4>{!c?<p>Loading the BSB text…</p>:rows.length?rows.map(r=><p key={r.v}><sup>{r.v}</sup> {r.t}</p>):<p>Text not found for this reference in the stored BSB.</p>}</div>};
function QPassages(){
const [c,setC]=useState<Corp|null>(bsbCache),[err,setErr]=useState('');
useEffect(()=>{if(bsbCache)return;let on=true;loadBsb().then(d=>on&&setC(d)).catch(e=>on&&setErr(String(e)));return()=>{on=false}},[]);
return <div className="panel"><p>Passages usually assigned to Q, meaning material in both Matthew and Luke but not in Mark. Each opens Luke and Matthew side by side in the Berean Standard Bible stored in the app, with NASB links on Bible Hub for when you are online. Q is the scholars’ reconstruction, not a document anyone holds. This list is not the Q text. It is a set of well-known double-tradition parallels. The page does not link to the International Q Project text, because that site was not opened for this list.</p>
<p><b>What “Q” means here.</b> It is the label for a hypothetical source of sayings behind Matthew and Luke (from the German <i>Quelle</i>, “source”). It is not the Qur’an, and it is not the “Q” in Qumran cave numbers such as 4Q or 11Q.</p>
{err&&<p>Could not load the text: {err}. Open the app once online so the text can be stored.</p>}
{qPassages.map(r=><details key={r.id}><summary>{r.t} ({r.luke} // {r.matt}) <Badge b={r.b}/></summary><p>{r.note}</p><div className="q-grid"><Col title="Luke" ref_={r.luke} c={c}/><Col title="Matthew" ref_={r.matt} c={c}/></div></details>)}</div>}
const Refs=({refs}:{refs:string[]})=><div className="ntm-refs">{refs.map(r=>{const u=bibleHubUrl(r);return u?<a key={r} href={u} target="_blank" rel="noopener noreferrer">{r} ↗</a>:<span key={r}>{r}</span>})}</div>;
const List=({items,intro}:{items:(Item&{refs?:string[]})[];intro:string})=><div className="panel"><p>{intro}</p>{items.map(it=><details key={it.id}><summary>{it.t} <Badge b={it.b}/></summary>{it.body.map((p,i)=><p key={i}>{p}</p>)}{it.note&&<p className="ntm-note">{it.note}</p>}{it.refs&&<Refs refs={it.refs}/>}</details>)}</div>;
export default function SynopticQ(){
const [tab,setTab]=useUrlTab<Tab>('data',TABS);
return <div className="ntm"><div className="page-head"><span className="eyebrow">MANUSCRIPTS · NEW TESTAMENT · GOSPELS</span><h1>The Synoptic Problem, Q and the “Q Gospel”</h1><p>How Matthew, Mark and Luke are related, what the Q hypothesis claims, the case for it and against it, and the further claim that Q was a gospel of its own. Scripture is the final authority; scholarly positions are labeled, and advocates are labeled as advocates.</p></div>
<div className="ntm-tabs" role="tablist" aria-label="Synoptic Problem views">{TABS.map(id=><button key={id} role="tab" aria-selected={tab===id} className={tab===id?'active':''} onClick={()=>setTab(id)}>{NAMES[id]}</button>)}</div>
{tab==='data'&&<List intro="The evidence every theory must explain. Counts and examples are as reported by the authors named." items={dataItems}/>}
{tab==='solutions'&&<List intro="The main proposed solutions. Each is stated as its holders state it, with the main objection. This page does not decide between them." items={solutionItems}/>}
{tab==='for'&&<List intro="The arguments for Q, with the main reply to each. Most are stated by defenders and answered by Goodacre or Watson." items={forItems}/>}
{tab==='against'&&<List intro="The case against Q and for alternatives. Goodacre and Watson hold Markan priority. Derickson holds Matthean priority and is an advocate." items={againstItems}/>}
{tab==='gospel'&&<List intro="Q as a sayings gospel with layers, a community and a competing view of salvation. This is a separate claim from the existence of Q, and critics of the claim include scholars who accept Q." items={gospelItems}/>}
{tab==='passages'&&<QPassages/>}
{tab==='q1149'&&<List intro="One saying in Q, Luke 11:49 // Matthew 23:34, where the two Gospels differ on who is speaking. This tab states the texts, the open question and the Reformed point. It does not settle the source question." items={q1149Items}/>}
{tab==='reformed'&&<List intro="What the Reformed and Baptist commitments here require, and do not require." items={reformedItems}/>}
{tab==='sources'&&<div className="panel"><h2>Sources</h2><p>Links open externally and need an internet connection. Each entry says what was actually read. Badges: Checked means read at source, Secondary means read through a summary or review, Advocate means a source that argues one side, Verify means abstract, excerpt or preview only, or not read.</p><div className="ntm-sources">{sources.map(s=><div key={s.t} className="ntm-src">{s.u?<a href={s.u} target="_blank" rel="noopener noreferrer">{s.t} ↗</a>:<strong>{s.t}</strong>} <Badge b={s.b}/><small>{s.r}</small></div>)}</div></div>}
</div>}
