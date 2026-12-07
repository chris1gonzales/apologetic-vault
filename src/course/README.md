# Learning path (v3.102)

Self-contained section of the Study course. Rules that keep it separable as its own app later:

- Nothing outside `src/course/` imports from here except the one `<PathCourse/>` line in `Curriculum.tsx`.
- This folder only READS Veritas content (conversations, sources, scholars, pages). Nothing in the research side depends on it.
- Own storage key (`vr-path-v1`), own data (`stages.ts`, `checks.ts`), own component (`PathCourse.tsx`).
- Lessons point to existing pages and drills by id; they do not copy content, so a source upgraded in the app updates here.
- Order (decided Dec 6): 1 Foundation, 2 The Bible and its text, 3 Answering skeptics, 4 Main worldviews (Islam, Roman Catholicism, Jehovah's Witnesses, Latter-day Saints, Hinduism), 5 Eastern Orthodoxy, 6 Specialist topics. The transcendental argument is taught in stage 1 and woven through every later stage (the `thread` line of each stage).
