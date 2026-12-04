# Veritas Reformata 3.66

Two fixes found in the mobile check of the live 3.65 site.

1. **Source links (SrcLink.tsx).** When one "Sources to check" line holds two works by the same author, each label now carries the year (and Part I/II if present), so "Hoffmeier 1997" and "Hoffmeier 2007" can be told apart. Print and library sources that have no link no longer render as a dead "#" link; they show as plain text marked "library", with the full title on hover.
2. **Offline saving (scripts/offline.mjs, src/offlineStatus.tsx).** The 13 MB Hadith file was stuck at "17/18" offline. The file is deployed and loads online; only the offline copy failed, and the worker hid the reason. Now: each large file is retried up to three times; a web page returned in place of a data file is rejected; the real error (for example a storage quota error) is shown in the status line as "reason: ..."; and when you open the Hadith page online, the file is saved for offline use as it loads. The app also asks the browser for persistent storage.

Not changed: content, search, navigation. Next build: the rest of the needs list, a "What's new" block on Overview, "Cited by" links from sources back to cards, and extra search keywords for the Pharaoh card.
