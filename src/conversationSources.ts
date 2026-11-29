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
  eaan:{t:"Evolutionary argument against naturalism (overview; Plantinga, 1993)",u:"https://en.wikipedia.org/wiki/Evolutionary_argument_against_naturalism",b:"verify"},
  sepNaturalism:{t:"Stanford Encyclopedia: Naturalism (overview)",u:"https://plato.stanford.edu/entries/naturalism/",b:"verify"},
  sepMoralRelativism:{t:"Stanford Encyclopedia: Moral Relativism",u:"https://plato.stanford.edu/entries/moral-relativism/",b:"secondary"},
  joyceNihilism:{t:"Joyce, Nihilism (International Encyclopedia of Ethics, 2013; abstract read)",u:"https://philpapers.org/rec/JOYN",b:"secondary"},
  moralNihilism:{t:"Moral nihilism / error theory (overview; Mackie’s argument from queerness)",u:"https://en.wikipedia.org/wiki/Moral_nihilism",b:"verify"},
  humanistPluralism:{t:"Humanism as a belief system (quotes Humanist Manifesto III) (advocate summary)",u:"https://pluralism.org/humanism-as-a-belief-system",b:"secondary"},
  ahaHumanism:{t:"American Humanist Association: what is humanism (advocate)",u:"https://americanhumanist.org/what-is-humanism/edwords-what-is-humanism/",b:"secondary"},
  mccallumHumanism:{t:"McCallum, Optimistic Secular Humanism (Christian critique, Monergism)",u:"https://monergism.com/node/563012",b:"secondary"},
  humanistManifesto:{t:"Humanist Manifesto I, II, III (overview)",u:"https://en.wikipedia.org/wiki/Humanist_Manifesto",b:"verify"},
  sepPhysicalism:{t:"Stanford Encyclopedia: Physicalism (overview)",u:"https://plato.stanford.edu/entries/physicalism/",b:"verify"},
  iepKnowledge:{t:"IEP: The Knowledge Argument Against Physicalism (Jackson’s Mary; Jackson’s later retraction)",u:"https://iep.utm.edu/know-arg/",b:"secondary"},
  sepQualia:{t:"Stanford Encyclopedia: Qualia: The Knowledge Argument",u:"https://plato.stanford.edu/entries/qualia-knowledge/",b:"secondary"},
  iepScientism:{t:"IEP: Scientism (definitions, defenses, critiques)",u:"https://iep.utm.edu/scientism/",b:"secondary"},
  karistoScientism:{t:"Karisto et al.: critiques of scientism and charitable definitions (advocate-leaning)",u:"https://philarchive.org/archive/HIEHNT",b:"secondary"},
  sepDualism:{t:"Stanford Encyclopedia: Dualism (mind and body; also the theological sense)",u:"https://plato.stanford.edu/entries/dualism/",b:"secondary"},
  tag:{t:"Transcendental argument for the existence of God (overview, includes critics)",u:"https://en.wikipedia.org/wiki/Transcendental_argument_for_the_existence_of_God",b:"verify"}
};
