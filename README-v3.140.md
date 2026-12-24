# Veritas Reformata 3.140
Search fixes.
- The Heresies page (heresies and doctrinal errors) was not in the search index. Now all 21 entries are, under "Other teachings".
- Matches at the start of a word now rank above matches inside another word, and when any word-start match exists, inside-word-only matches are dropped (so "gnosticism" no longer returns Agnosticism pages). If nothing matches at a word start, inside-word matches still show (e.g. "ostic").
- The result label reads "Heresies and doctrinal errors".
Files: src/searchIndex.ts, src/GlobalSearch.tsx, src/WhatsNew.tsx.
Deploy: unzip, copy to clone, commit and push with GitHub Desktop, then tap "Apply update".
