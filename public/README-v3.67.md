# Veritas Reformata 3.67

Findability, from the audit of the live 3.65 site.

1. **What's new on Overview** (src/WhatsNew.tsx). A short "Recently added" block above the module cards. Each item opens the page, account and card directly. To add items in later builds, edit the list at the top of that file.
2. **"Cited by" on Primary sources** (SourcesRegister.tsx). Each source row lists the contradiction cards that cite it; tapping one opens that card.
3. **Search ranking for the Pharaoh card.** The "king, not Pharaoh" card now has extra keywords (Pharaoh, title, anachronism, Egyptian king, Sheshonq, Hyksos). "Pharaoh title" and "Egyptian king" now rank it first. The bare word "Pharaoh" still ranks it 7th of 27, because many Moses cards legitimately match that word.
4. **Pointer in the Islam menu group.** A one-line note under the group says where the contradiction cards are.

Also fixed: jumping to a card from search (or from What's new) used to open and highlight the collapsed "All contradictions" index instead of the card, because the index lists every title. The index is now skipped, so the card itself opens.

Carried over from 3.66: distinct source-link labels, and the offline-save fix with an error reason in the status line.
