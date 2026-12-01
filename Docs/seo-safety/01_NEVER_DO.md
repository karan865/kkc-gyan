# 01 — NEVER DO (these can wipe out rankings or impressions)

Every rule below comes from Google's own documentation or from what sites that dropped in 2026 core and spam updates had in common. **Applies to every page, feature, prompt and future stage.** Any agent working on this repo must read this file first.

> **Seedhi baat:** Google ko lagna chahiye ki har page ek asli student ki madad ke liye bana hai, search engine ko phansane ke liye nahi. Neeche wali cheezein Google ki nazar me "phansana" hain.

Sources are listed at the end (S1–S8).

---

## A. Content made at scale

**1. Mass-produced pages with only a few words changed.** No batches of pages where only the question, year, exam or topic name changes and the rest is the same template text.
- *Google:* "Scaled content abuse" — "many pages … generated for the primary purpose of manipulating search rankings and not helping users", **no matter how it's created** (AI, templates or people) (S1).
- *Nov 2026 losers:* sites with thousands of programmatic / commodity pages (S6).
- *On our site:* the 300 `/q/` pages (58% of their text is shared template), `/questions/<topic>/` (53% shared), the year/subject PYQ pages. A page may be indexable **only** if most of its main content is unique to it (see `02_MUST_DO.md` §A).

**2. Doorway pages.** No several similar pages built to rank for near-identical queries that all send the user to the same place.
- *Google:* "Doorway abuse": "substantially similar pages", or pages "generated to funnel visitors into the actual usable or relevant portion" of a site (S1).
- *On our site:* `/mock-test/reasoning/` + `/ssc-cgl/mock-test/reasoning/` (same "start SSC sectional" button); `/ssc/mock-test/` (lists one exam = copy of `/ssc-cgl/mock-test/`); `/ssc-cgl/books/` vs `/jpsc/books/` (73% identical). **One page per real intent.**

**3. Thin pages in the index.** No indexable page with little main content: "coming soon", empty lists, or a heading plus a button.
- *Google:* pages should leave readers feeling "they've learned enough"; content that makes people search again is a warning sign (S2).
- *On our site:* keep the gates in `src/site/seo/indexing.ts`. Never lower the thresholds to get more pages indexed.

**4. Unreviewed AI text.** No AI-written notes, FAQs, intros, explanations, titles, descriptions or alt text without a human checking facts and quality.
- *Google:* AI content "without manual oversight or curation represents little to no effort"; fact-check everything, metadata included (S3).
- *On our site:* topic notes, typing passages, FAQs, page intros and Hindi text were written by AI agents. Each must be in the human-review log (`Docs/seo-safety/REVIEW_LOG.md`) before its page is indexable.

**5. Stacked fluff or FAQ blocks** at the bottom of pages to "add content".
- *Nov 2026:* sites with AI fluff / FAQ sections stacked under the main content lost up to 80% visibility (S6).
- *On our site:* at most one short FAQ, and only on hubs/info pages. Real questions only, verified answers only. Never auto-generated per page.

**6. Machine translation without native review.**
- *Google:* translated pages are fine only if they add value. Scaled translation with little value still falls under scaled content abuse, and Google's John Mueller advises review by a native speaker (S7, S8).
- *On our site:* `/hi/*` pages and Hindi overlays stay noindex until a Hindi-native reviewer signs them off in the review log.

**7. Scraped, copied or reworded content** from other sites (coaching sites, books, apps, PDFs), including "synonym-swapped" text.
- *Google:* "Scraping" and the scaled-content example of "synonymizing, translating, or … obfuscation" (S1).

**8. The same question + explanation on many indexable pages.** Each question gets **one primary indexable home**. Other pages show short previews or link to it.
- *On our site:* today 103 questions appear on 5 or more indexable pages, up to 83 pages for one question (as related-question links). Reduce this.

**9. Writing to a word count**, or padding pages to pass a checker.
- *Google:* "Are you writing to a particular word count because you've heard … Google has a preferred word count? (No, we don't.)" (S2).
- *Lesson from this repo:* an agent once appended the same sentence to 100+ meta descriptions to pass `seo:check`. That is exactly this mistake. Never again.

**10. Topics outside our niche** (sarkari job news, results of unrelated exams, general trending news) just for traffic.
- *Google:* entering a niche "without any real expertise … mainly because you thought you'd get search traffic" is a warning sign (S2).

## B. Trust and honesty

**11. False or unverifiable claims.** Forbidden examples:
- "every question is bilingual" (the SSC bank has no Hindi);
- "verified answers" (not human-verified);
- "step-by-step explanations" (many are one line);
- "official question paper";
- "100% accurate";
- "guaranteed selection".
- *Google:* trust is the most important part of E-E-A-T; easily verified factual errors hurt (S2).

**12. Wrong PYQ labels.** Never call generated or practice questions "PYQ". Never call year-grouped PYQs an "official paper" or "Shift X paper".

**13. Answers that don't exist yet.** No announced-looking exam dates, admit card dates or "expected cut-off" without an official source.
- *Google:* warning sign: "promise to answer a question that actually has no answer, such as suggesting there's a release date … when one isn't confirmed" (S2).

**14. Fake freshness.** Never change "Last updated", the sitemap `<lastmod>` or the year in titles unless the content really changed.
- *Google:* "changing the date of pages to make them seem fresh when the content has not substantially changed" is a warning sign (S2). Google stops trusting a site's `lastmod` if it doesn't match reality (S5).
- *On our site:* never set `lastUpdated` = build date automatically, and never bump `cycleYear` without updating the facts.

**15. Fake authors.** No invented names, AI headshots or false credentials.
- *Google:* calls this deception (S2).

**16. Looking official.** Never use SSC/JPSC logos or emblems, "official website" wording, or a design that copies government sites.
- *Google:* "Scam and fraud" / impersonation (S1).
- *On our site:* keep the "not affiliated" disclaimer on every page.

## C. Technical manipulation

**17. Cloaking.** Never serve different content to Googlebot and to users. No user-agent or IP checks, and no SEO-only HTML.
- *On our site:* Exam Focus must stay purely client-side with identical HTML for everyone (enforced by `npm run parity:check`) (S1).

**18. Hidden text or links for SEO:** keyword blocks off-screen, zero opacity, white-on-white, tiny links.
- Tabs, accordions and `<details>` for real UX are fine (S1).
- Exam Focus hides **lists for the chosen exam only**, never the H1, intro or main text.

**19. Sneaky or weak redirects.**
- No redirects that depend on referrer, device or user agent (S1).
- Prefer server-side **301** redirects. JavaScript redirects are the last resort (S4).
- Never combine `noindex` + `rel=canonical` to another URL + a JS redirect on one page (conflicting signals).

**20. Keyword stuffing** in titles, H1s, alt text, footers or URL slugs. This includes listing exam names or keyword variants (S1).
- One main keyword per page, written naturally.

**21. Link schemes.**
- No buying, selling or exchanging links.
- No link-for-link deals with coaching sites.
- No PBNs, directory or bookmark spam, automated link services, or guest posts with keyword anchors.
- **Widget/embed links:** the embeddable quiz credit link must be `rel="nofollow"` with a plain brand anchor. Google lists "keyword-rich, hidden, or low-quality links embedded in widgets that are distributed across various sites" as link spam (S1).
- **No sitewide footer links between the owner's sites** (kkctools.com ↔ kkcgyan.in). "Widely distributed links in the footers or templates of various sites" is link spam (S1). One contextual link on an About page is the maximum.

**22. Fake or misleading structured data:**
- no `AggregateRating`/`Review` without real reviews;
- no FAQPage, HowTo or QAPage markup to chase rich results;
- no markup describing content that isn't visible on the page (S3).

**23. Intrusive popups:**
- no full-screen interstitials;
- no dialogs covering the main content right after a visitor lands from Search;
- no popups on the CBT exam screen (S4b).
- *On our site:* the exam chooser must be small (≤ 30% of the mobile viewport), dismissible, and never on the first page view of a visitor arriving from a search engine.

**24. Back-button hijacking.** Never interfere with browser history so users can't go back.
- *Google:* now a listed malicious practice (S1).
- *On our site:* the leave-guard is allowed **only** inside `/app/mock/test/` (a noindex exam screen), and must let the user leave after confirming.

**25. Misleading functionality.** No tool that claims what it can't do.
- *Google:* "Misleading functionality" (S1).
- *On our site:* the marks calculator stays noindex until it's tested on real response sheets. The typing test must not show official pass/fail verdicts without verified rules.

**26. Junk in the index.**
- No indexable `/app/*`, query-string URLs, archives, legacy stubs or empty pages.
- No noindex URL in the sitemap.
- No canonical pointing to a noindex or redirecting URL.

**27. Big-bang launches and churn.**
- Don't put hundreds of new templated pages into the index on day one of a new domain.
- Don't mass-delete or mass-rewrite pages just to look "fresh" (S2).
- Grow in phases (see `04_LAUNCH_GATE.md`).

**28. Automated Google queries:** no scraping of Google results or rank checking by bots ("machine-generated traffic", S1). Use Search Console.

**29. Hosting copyrighted material:**
- no uploaded coaching PDFs, book scans or copied paid test series;
- valid copyright removals can demote the **whole site** (S1).

**30. Escaping a penalty instead of fixing it.** Never try to dodge problems with a new domain, subdomain or folder.
- *Google:* "policy circumvention" can lead to broader action (S1). Domain changes don't escape prior quality signals (S6).

---

## Sources

- **S1** Google: Spam policies for Google web search — https://developers.google.com/search/docs/essentials/spam-policies
- **S2** Google: Creating helpful, reliable, people-first content — https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- **S3** Google: Guidance on using generative AI content — https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- **S4** Google: Redirects and Google Search — https://developers.google.com/search/docs/crawling-indexing/301-redirects
- **S4b** Google: Avoid intrusive interstitials and dialogs — https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials
- **S5** Google blog (lastmod must match reality) — https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping
- **S6** GSQi, November 2026 core update case studies — https://www.gsqi.com/marketing-blog/twas-the-core-before-core-google-november-2026-core-update-analysis-case-studies/
- **S7** GSQi, auto-translated content and scaled content abuse — https://www.gsqi.com/marketing-blog/auto-translating-content-google-scaled-content-abuse/
- **S8** Search Engine Roundtable, Google softens automated translation stance — https://www.seroundtable.com/google-softens-automated-translation-stance-39579.html
