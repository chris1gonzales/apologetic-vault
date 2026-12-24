# Veritas Reformata 3.138
Search: misspelling tolerance and "Did you mean…?".
- Partial words already match (substring), e.g. "gnost", "predest".
- New: when a search word is not in the app's own vocabulary (4+ letters), the closest word is suggested (one letter off for 4–6 letters, two for 7+, swapped letters count as one). Close matches are added below the exact ones, which always rank first.
- Offline, no new libraries. Files: src/searchIndex.ts (didYouMean), src/GlobalSearch.tsx.
Deploy: unzip, copy to clone, commit and push with GitHub Desktop, then tap "Apply update".
