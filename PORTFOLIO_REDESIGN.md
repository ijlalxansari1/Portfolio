# DataDen portfolio redesign and release handoff

The redesigned homepage gives a recruiter three immediate actions: review the projects, download the résumé, or email Ijlal. The working copy renders the homepage and its case studies on the server and reads published portfolio records from Payload. The production site still serves the baseline audited on December 1, 2026.

## Production baseline

| Area | Finding | Redesign response |
| --- | --- | --- |
| Loading states | Initial HTML contained five deferred placeholders in **Full tool stack**, **Send a message**, **Services**, **Interactive demos**, and **Beyond code**. Opening the disclosures depended on hydration. Writing had a dynamic loading fallback in source and rendered in the sampled live HTML inside a closed disclosure. | Critical content renders in the first response. The homepage has zero loading labels. |
| Positioning | The hero’s brief Python and SQL statement was credible. The project summaries offered limited support and availability mentioned data roles without specifying level or adjacent role types. | The name and role share one H1. Availability names the hiring level and target roles. Three project cards and two internship entries support the introduction. |
| Navigation and mobile | Work linked to the projects, but Writing sat under **More**. The mobile menu’s accessible name differed from its visible label in Lighthouse. The sampled 390 px layout had no page-level overflow. | A sticky navigation row shows all five destinations at mobile widths. The controls and links work without JavaScript. |
| Project credibility | Champions League, Bank ETL, and Aether had short cards with little implementation evidence. Journey used a vague repository description. Portfolio and churn lacked dedicated evidence pages. Some imported descriptions were generic or theme-specific. | Five case-study routes carry implementation details, with original plots and file links where available. Journey is a supporting repository with concrete exercises. |
| Experience | The ~20% and ~30–35% claims combined different outcomes without context. Internship output and individual contributions were hard to scan. | Separate outcome estimates, personal contributions, dates, tools, and notes grounded in the existing résumé. |
| Skills | No evidence was linked from the featured Dagster, dbt, AWS, Docker, and FastAPI badges. Spark and Airflow were also present in the legacy content. | The homepage focuses on demonstrable pipeline, reporting, and quality skills. Advanced-tool evidence belongs in a project once it is available. |
| SEO | The homepage had title, description, canonical, social tags, and profile schema. The LinkedIn identity URL in JSON-LD differed from the visible URL. The sitemap contained two routes. Articles and projects lacked individual crawlable URLs. | Dedicated URLs, canonical tags, social metadata, structured data, and sitemap entries. Existing article query links redirect to article URLs. |
| Accessibility | The sampled live page included main and navigation landmarks, and its images had alt attributes. The mobile accessible-name mismatch was a specific issue that the rounded Lighthouse score obscured. Details hid important content. | Semantic landmarks, one H1 per page, visible focus, native links and disclosures, descriptive image alternatives, text equivalents for project visuals, and a skip link. |
| Performance | Mobile Lighthouse recorded 57 performance, 4.8 s LCP, 550 ms total blocking time, and 435 KiB transferred. It estimated 78 KiB of unused JavaScript. The homepage loaded runtime code for experiences and a separate client CMS request. | The recruiter routes render on the server without the Lab providers, client CMS hydration, animation, or embedded demos. A local variable font, sized WebP images, and lazy noncritical images limit the startup work. |
| Recruiter conversion | A résumé link already existed near the hero. The footer missed a résumé and direct email link, writing was hidden, and the contact area competed with a form and WhatsApp. | Résumé in the header, hero, contact, and footer. Direct email in the hero, contact, and footer. Public contact uses the email printed on the downloaded résumé. |

Sources include the live homepage and sitemap, the browser and Lighthouse captures, and the repository’s legacy public components. [Live homepage](https://dataden.vercel.app/) · [Production sitemap](https://dataden.vercel.app/sitemap.xml)

## Page structure and copy

| Order | Section | Content |
| --- | --- | --- |
| 1 | Hero | **Ijlal Ansari · Data Engineer**. “I build Python and SQL pipelines, validate datasets, and automate analytics reporting.” Availability, Gilgit, project links, résumé, email, and professional profiles. |
| 2 | Proof | Featured data project and internship counts plus the core Python and SQL stack. |
| 3 | Projects | Champions League ETL leads with results and a leaderboard. Bank ETL and Aether follow. Churn, the portfolio, and the practice repository are supporting work. |
| 4 | Experience | **LivingPath** cleaned and validated senior-housing data, with an estimated 20% reduction in manual preprocessing. **Precisetec** analyzed 100K+ records and maintained 5+ dashboards, with estimated reductions of 35% in ETL time and 30% in manual reporting effort. |
| 5 | Skills | Pipelines and modeling, analytics and reporting, and data quality and governance. Each group links to relevant work. |
| 6 | Writing | Two practical ETL and SQL validation notes. Existing TraceFlow, audit logging, bias detection, and curriculum writing remain available. |
| 7 | Education | BS in Software Engineering at Karakoram International University, plus linked course credentials. |
| 8 | Contact | **Let’s build reliable data systems.** Direct email and résumé actions for hiring teams or collaborators. |
| 9 | Footer | Name, role, email, LinkedIn, GitHub, résumé, copyright, and secondary links to the Lab. |

| Previous section | Decision |
| --- | --- |
| Services | Moved to the Lab archive. |
| Interactive demos | Aether lives alongside its case study. The Lab and data-quality demo remain reachable from the footer. |
| Beyond code | Moved to the Lab archive. |
| More from DataDen | Removed from the recruiter flow. The Lab has one direct footer entry. |
| Full tool stack | Replaced with three evidence-linked skill groups. |
| Let’s talk data | Replaced by direct contact actions. |
| Frequently asked questions | Folded the résumé, pipeline, and contact answers into the relevant page sections. |
| Blog & Research | Replaced by visible writing previews and individual article routes. |

## Visual system and search metadata

Use a 1,168 px maximum desktop width, a neutral surface, cobalt accents, and navy evidence panels. Use Plus Jakarta Sans for reading and system monospace for technical labels. The hero pairs the existing headshot with a pipeline motif. The lead project uses a text-readable chart, and the Bank ETL card uses actual output rows.

The homepage title is **Ijlal Ansari | Data Engineer | Python, SQL & ETL**. Its description identifies Python and SQL ETL, data validation, and automated reporting. Each project and article has its own title, description, canonical, Open Graph, and Twitter tags. The homepage uses Person, WebSite, and ProfilePage JSON-LD. Project pages use CreativeWork and BreadcrumbList. Article pages use BlogPosting and BreadcrumbList. Keep the existing Search Console verification and submit the updated sitemap after release. Check indexing and impressions for name and Python/SQL ETL searches over time.

## Priorities and project evidence

1. **Make the recruiter path immediate.** The first response includes projects, résumé, email, experience, skills, and writing.
2. **Put real artifacts beside case-study claims.** The project pages link original scripts, data, and preserved outputs. Two ETL studies include example SQL. Churn includes notebook links and saved model results.
3. **Make claims defensible.** Confirm the before/after periods, measurement units, and individual contributions for the internship estimates. The résumé supports the published estimates. Raw measurement logs and permission to share internship data would support more detail. [Current résumé](public/ijlalansari.pdf)
4. **Finish readiness checks.** Validate navigation and links, perform an assistive-technology walkthrough, then compare live Core Web Vitals after an approved release.

| Project | Evidence included now | Next improvement |
| --- | --- | --- |
| Champions League ETL | Three CSVs, three PostgreSQL tables, 747 rows in the processed key-stats CSV, a table map, original Matplotlib output, and sample SQL. | Fix path handling in the setup instructions. Add schema checks, stable player/club keys, duplicate diagnostics, and a staged load. Publish a reproducible row-count report and the exact command used to rerun it. [Source repository](https://github.com/ijlalxansari1/ucl-etl-pipeline) |
| Bank ETL | Archived source, conversion code, FX input, two actual output rows, and a query against SQLite. | Add dated and sourced FX rates, schema and conversion assertions, and an output reconciliation test. The repository README can then document a setup command and the expected 10 rows and four currencies. [Source repository](https://github.com/ijlalxansari1/Bank_ETL) |
| Aether | Public MVP screenshot, live link, browser worker and storage architecture, SQL example, and source links. | Record a short walkthrough with a public sample file and show its import, cleaning, SQL result, and dashboard. Document persistence behavior and measure practical browser limits. [Source repository](https://github.com/ijlalxansari1/Aether) · [Live MVP](https://aether-blond-nine.vercel.app/) |

## New projects that strengthen the portfolio

- **Incremental dbt reporting model.** Load versioned public order data into PostgreSQL or DuckDB. Build staging, an incremental fact table, and a reporting mart. Publish a lineage graph, key and relationship tests, a rebuild command, and a late-arriving record example.
- **Recoverable Airflow ingestion.** Schedule a small public API ingest to dated partitions with retries, backfills, idempotent writes, and a failure notification. Demonstrate a duplicate-free rerun and record a failed-then-recovered run.
- **Power BI quality and reporting workflow.** Build a tested SQL model and a dashboard using public transportation or vehicle data. Publish the model grain, KPI definitions, a screenshot, and an honest before/after manual-step comparison.

## 30-day implementation plan

| Days | Work | Evidence to finish |
| --- | --- | --- |
| 1–4 | Confirm résumé contact, role targets, internship estimates, and public links. Review the homepage on real devices. | Approved copy, one verified primary email, and annotated desktop and mobile previews. |
| 5–11 | Make Champions League ETL reproducible. Bring Bank ETL’s FX dates, validation, and README up to the same standard. | One-command setup or clear prerequisites, passing checks, and small output artifacts for both pipelines. |
| 12–18 | Record the Aether sample workflow. Finish the dbt reporting project and publish a practical article after it works. | A short walkthrough, model diagram, test results, and reproducible source. |
| 19–24 | Rehearse the site with keyboard and a screen reader. Check the CMS, link destinations, metadata, and a slow-mobile load. | Closed QA findings and a release candidate. |
| 25–30 | After release approval, deploy, submit the sitemap, rerun PageSpeed Insights, and use the same case-study link in applications. | Verified production routes, an indexing check, and a baseline for later search and recruiter-conversion measurements. |

## Verification results

The production build and TypeScript check passed. Chrome verified five case studies, six article routes, the old article redirect, a 404, the résumé download, and the homepage, article, and project flow with JavaScript disabled. No page-level overflow occurred at 320, 390, 620, 768, 1024, or 1,440 px. Axe reported zero violations on the homepage, all five case studies, and all six articles. All 12 pages passed keyboard skip navigation, visible focus, and layout reflow at a 640 CSS pixel viewport. Chrome exposed the main, banner, navigation, and footer landmarks. Manual screen-reader testing remains open.

| Lighthouse lab run | Performance | LCP | Total blocking time | Transfer size |
| --- | ---: | ---: | ---: | ---: |
| Live baseline, mobile | 57 | 4.8 s | 550 ms | 435 KiB |
| Local redesign, mobile | 87 | 3.0 s | 300 ms | 282 KiB |
| Local redesign, desktop | 100 | 0.7 s | 20 ms | 282 KiB |

The local Lighthouse runs scored 100 for accessibility, best practices, and SEO. The live baseline and localhost measurements include different network conditions.

The Bank ETL sample query returned the expected results against the repository’s SQLite database. The Champions League query returned the expected leaderboard against a temporary PostgreSQL table loaded from the 747-row processed CSV. These checks covered the published query examples.

## Before deployment

- Check the home, every project page, every writing page, the intentional 404, the old article redirects, and the Lab return paths.
- Confirm the PDF download name and file, direct mailto recipient, profiles, demo, source files, and course verification URLs. LinkedIn’s browser challenge prevented automated confirmation of the destination profile.
- Check keyboard order, skip navigation, focus visibility, headings, image alt text, disclosures, and zoom. Walk through navigation and case studies with Narrator, NVDA, or VoiceOver and confirm announcements manually.
- Check 320 px through desktop widths, touch controls, and a slow-mobile profile. Use real devices for browser coverage.
- Check page metadata, schema, robots, sitemap, and unintended indexing on a production-equivalent deployment. Use Search Console and the Rich Results Test after the canonical site is available.
- Confirm the approved CMS publication state and review the two new first-person technical notes before publishing.
- Run PageSpeed Insights for desktop and mobile after release. Its API returned a quota error during this pass. Compare lab Lighthouse runs with field performance when enough field data becomes available.
- Confirm permission to deploy and verify the live canonical URL after release.
