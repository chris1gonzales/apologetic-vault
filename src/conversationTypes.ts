// Branching practice conversations (v3.60). Original scripts, no source text reproduced.
// Every turn: the other person speaks; the learner picks one of three replies (shown in a shuffled order).
// A = strong, B = weak but common, C = harmful. A weak or harmful reply gets feedback and the other person's
// pushback, then a recovery choice: repair (fix) or press the same point harder (ends the conversation).
export type Ism='atheism'|'naturalism'|'agnosticism'|'relativism'|'nihilism'|'humanism'|'materialism'|'scientism'|'dualism'|'monism'|'skepticism'|'pluralism'|'determinism'|'islam'|'jw'|'lds'|'catholic'|'orthodox'|'objections'|'tag';
export type Badge='checked'|'secondary'|'verify';
export type Opt={t:string;f:string};
export type Weak={t:string;f:string;push:string};
export type Turn={say:string;a:Opt;b:Weak;c:Weak;fix:Opt;who?:string[]};
export type Conv={
  id:string;ism:Ism;title:string;persona:string;level:1|2|3;
  opener:string;
  turns:Turn[];
  ending:{strong:string;repaired:string;closed:string};
  debrief:string[];
  scripture:string[];
  study:string;
  sources:{t:string;u:string;b:Badge}[];
};
export const ismLabels:Record<Ism,string>={atheism:'Atheism',naturalism:'Naturalism',agnosticism:'Agnosticism',relativism:'Relativism',nihilism:'Nihilism',humanism:'Secular humanism',materialism:'Materialism',scientism:'Scientism',dualism:'Dualism',monism:'Monism',skepticism:'Skepticism',pluralism:'Pluralism',determinism:'Determinism',islam:'Islam (street conversations)',jw:'Jehovah’s Witnesses (door conversations)',lds:'Latter-day Saints (door conversations)',catholic:'Roman Catholics (family and friends)',orthodox:'Eastern Orthodox (family and friends)',objections:'Skeptical neighbours (Bible and church objections)',tag:'Presuppositional practice (TAG drills)'};
