import type{Badge}from './conversationTypes';
// Shared source links for the practice conversations. Badge = how much of the source was actually read.
// "secondary" = a search excerpt or summary was read, not the full source. "verify" = single excerpt, check before relying on it.
export type Src={t:string;u:string;b:Badge};
export const S:Record<string,Src>={
  sepAtheism:{t:"Stanford Encyclopedia: Atheism and Agnosticism (definitions)",u:"https://plato.stanford.edu/entries/atheism-agnosticism/",b:"secondary"},
  flew:{t:"Flew, The Presumption of Atheism (1972): negative and positive atheism (advocate)",u:"https://infidels.org/?p=24209",b:"secondary"},
  gageDawkins:{t:"Gage, critique of Dawkins’s Ultimate 747 Gambit",u:"https://philarchive.org/archive/GAGITG",b:"secondary"},
  wielenberg:{t:"Wielenberg, Dawkins’s Gambit, Hume’s Aroma, and God’s Simplicity",u:"https://philarchive.org/archive/WIEDGH",b:"secondary"},
  plantingaDawkins:{t:"Plantinga’s review of The God Delusion (excerpts)",u:"https://webpages.uidaho.edu/ngier/Dawkins.htm",b:"secondary"},
  frameBahnsen:{t:"Frame on the Bahnsen–Stein debate",u:"https://frame-poythress.org/bahnsen-at-the-stein-debate/",b:"secondary"},
  eaan:{t:"Naturalism Defeated? Essays on Plantinga’s evolutionary argument against naturalism (Notre Dame Philosophical Reviews; review read in part)",u:"https://ndpr.nd.edu/news/naturalism-defeated-essays-on-plantinga-s-evolutionary-argument-against-naturalism/",b:"secondary"},
  humeMiracles:{t:"Hume, Enquiry Concerning Human Understanding, Section X “Of Miracles” (Hume Texts Online; full section read from text pasted by Chris)",u:"https://davidhume.org/texts/e/10",b:"checked"},
  dof:{t:"Van Til, The Defense of the Faith (P&R, 1955), chs. III, V–VII, XI: pages read at the source (archive.org scan supplied by Chris)",u:"https://archive.org/details/defenseoffaith00vant",b:"checked"},
  wcb:{t:"Plantinga, Warranted Christian Belief (OUP 2000), pp. 227–232 and 282–283: the evolutionary argument against naturalism (CCEL text supplied by Chris)",u:"http://www.ccel.org/ccel/plantinga/warrant3.html",b:"checked"},
  wpf12:{t:"Plantinga, Warrant and Proper Function (OUP 1993), ch. 12 “Is Naturalism Irrational?” (OUP chapter abstract only)",u:"#",b:"secondary"},
  fitelsonSober:{t:"Fitelson and Sober, Plantinga’s Probability Arguments Against Evolutionary Naturalism (Pacific Philosophical Quarterly 79, 1998; copy on csulb.edu, summary read)",u:"https://home.csulb.edu/~cwallis/382/readings/690/fittleson.sober.plantingas%20argument.marked.pdf",b:"secondary"},
  sepNaturalism:{t:"Stanford Encyclopedia: Naturalism (overview)",u:"https://plato.stanford.edu/entries/naturalism/",b:"verify"},
  sepMoralRelativism:{t:"Stanford Encyclopedia: Moral Relativism",u:"https://plato.stanford.edu/entries/moral-relativism/",b:"secondary"},
  joyceNihilism:{t:"Joyce, Nihilism (International Encyclopedia of Ethics, 2013; abstract read)",u:"https://philpapers.org/rec/JOYN",b:"secondary"},
  moralNihilism:{t:"Joyce, Nihilism (error theory; entry in the International Encyclopedia of Ethics, 2013)",u:"https://philpapers.org/rec/JOYN",b:"secondary"},
  humanistPluralism:{t:"Humanism as a belief system (quotes Humanist Manifesto III) (advocate summary)",u:"https://pluralism.org/humanism-as-a-belief-system",b:"secondary"},
  ahaHumanism:{t:"American Humanist Association: what is humanism (advocate)",u:"https://americanhumanist.org/what-is-humanism/edwords-what-is-humanism/",b:"secondary"},
  mccallumHumanism:{t:"McCallum, Optimistic Secular Humanism (Christian critique, Monergism)",u:"https://monergism.com/node/563012",b:"secondary"},
  humanistManifesto:{t:"Humanism and Its Aspirations (Humanist Manifesto III), American Humanist Association (primary text; advocate)",u:"https://americanhumanist.org/what-is-humanism/manifesto3/",b:"secondary"},
  sepPhysicalism:{t:"Stanford Encyclopedia: Physicalism (overview)",u:"https://plato.stanford.edu/entries/physicalism/",b:"verify"},
  iepKnowledge:{t:"IEP: The Knowledge Argument Against Physicalism (Jackson’s Mary; Jackson’s later retraction)",u:"https://iep.utm.edu/know-arg/",b:"secondary"},
  sepQualia:{t:"Stanford Encyclopedia: Qualia: The Knowledge Argument",u:"https://plato.stanford.edu/entries/qualia-knowledge/",b:"secondary"},
  iepScientism:{t:"IEP: Scientism (definitions, defenses, critiques)",u:"https://iep.utm.edu/scientism/",b:"secondary"},
  karistoScientism:{t:"Hietanen and others, How Not to Criticise Scientism (Metaphilosophy 51/4, 2020; abstract read; advocate-leaning)",u:"https://philarchive.org/archive/HIEHNT",b:"secondary"},
  sepMonism:{t:"Stanford Encyclopedia: Monism (kinds of monism; arguments for and against)",u:"https://plato.stanford.edu/entries/monism/",b:"secondary"},
  sepSkepticism:{t:"Stanford Encyclopedia: Skepticism (2006 archive version)",u:"https://plato.stanford.edu/archives/sum2006/entries/skepticism",b:"secondary"},
  sepSkepticismAncient:{t:"Stanford Encyclopedia: Ancient Skepticism (search excerpt only)",u:"https://plato.stanford.edu/entries/skepticism-ancient/",b:"verify"},
  iepDiversity:{t:"Internet Encyclopedia of Philosophy: Theories of Religious Diversity",u:"https://iep.utm.edu/reli-div/",b:"secondary"},
  sepReligiousDiversity:{t:"Stanford Encyclopedia: Religious Diversity (Pluralism), archive (search excerpt only)",u:"https://plato.stanford.edu/archives/sum2004/entries/religious-pluralism/",b:"verify"},
  sepDeterminism:{t:"Stanford Encyclopedia: Causal Determinism",u:"https://plato.stanford.edu/entries/determinism-causal/",b:"secondary"},
  sepDualism:{t:"Stanford Encyclopedia: Dualism (mind and body; also the theological sense)",u:"https://plato.stanford.edu/entries/dualism/",b:"secondary"},
  tag:{t:"Stanford Encyclopedia: Transcendental Arguments (general; not specific to the theistic version)",u:"https://plato.stanford.edu/entries/transcendental-arguments/",b:"secondary"}
};
