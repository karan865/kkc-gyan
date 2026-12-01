# Monthly SEO & Content Review Checklist

1. **Google Search Console**
   - Check Indexing → Pages for coverage errors or unexpected `noindex` exclusions.
   - Review top queries and pages with high impressions + low CTR (rewrite `<title>` / `description`).
   - Inspect "Crawled — currently not indexed" pages (improve content depth or add `noindex`).
   - Collect new keyword ideas from GSC search queries.

2. **Facts & Official Notices**
   - Check `ssc.gov.in` and `jpsc.gov.in` for any new exam notifications, date changes, or cut-off PDFs.
   - Update `src/data/exams/*.ts` and `Docs/execution-plan/PROGRESS.md` ("Facts to verify").

3. **Technical Checks**
   - Run `npm run check`, `npm test`, `npm run build`, `npm run seo:check`, and `npm run links:check`.
