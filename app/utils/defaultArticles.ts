export const defaultArticles = [
  {
    id: 1,
    author: "Ijlal ansari",
    image: "https://picsum.photos/800/400?random=10",
    date: "January 2025",
    category: "Platform Design",
    title: "Building TraceFlow: A Practical Framework for Trustworthy Data Systems",
    excerpt: "How I approached building governance, bias detection, and explainability as structural features — not afterthoughts.",
    readTime: "8 min read",
    content: [
      "Most data systems follow a predetermined path. I wanted to break that assumption by designing a framework that made governance and explainability part of the foundation.",
      "The core insight was simple: if bias detection and explainability aren't structural features of your pipeline, they'll always be afterthoughts that get deprioritized when deadlines hit.",
      "I designed the system around a layered approach where every dataset is checked for quality, lineage, and trust before it reaches downstream analytics.",
      "The RBAC system implements 24 granular permissions across 3 tiers — Viewer, Analyst, and Admin — ensuring that sensitive data access is always auditable.",
      "Every action in the system is logged to an append-only audit trail in PostgreSQL, creating an immutable record that satisfies most compliance frameworks.",
    ],
    keyPoints: ["Governance must be structural, not decorative", "Bias detection as a mandatory pipeline stage", "Append-only audit logs for compliance", "RBAC with 24 granular permissions"]
  },
  {
    id: 2,
    author: "Ijlal ansari",
    image: "https://picsum.photos/400/240?random=11",
    date: "February 2025",
    category: "Data Engineering",
    title: "Why Append-Only Audit Logs Matter in Data Governance",
    excerpt: "The case for immutable audit trails and how to implement them in PostgreSQL without sacrificing performance.",
    readTime: "6 min read",
    content: [
      "In any regulated industry, the question isn't whether you need audit logs — it's whether your audit logs can be trusted. Mutable logs are essentially worthless for compliance because they can be retroactively altered.",
      "Append-only tables in PostgreSQL use a simple but powerful pattern: no UPDATE or DELETE permissions on the audit table, with all writes going through a dedicated INSERT-only function.",
      "The performance concern is real but manageable. By partitioning the audit table by month and using BRIN indexes on the timestamp column, we maintain sub-millisecond insert times even at scale.",
      "In the implementation, every change generates an immutable audit trail so that the data story remains clear and reviewable over time.",
    ],
    keyPoints: ["Mutable logs are worthless for compliance", "INSERT-only functions prevent tampering", "BRIN indexes for time-series performance", "Trigger-based automatic audit generation"]
  },
  {
    id: 3,
    author: "Ijlal ansari",
    image: "https://picsum.photos/400/240?random=12",
    date: "March 2025",
    category: "Ethics & AI",
    title: "Detecting Bias in ML Pipelines with Fairlearn and SHAP",
    excerpt: "A practical walkthrough of measuring demographic parity and using SHAP to explain model decisions to non-technical stakeholders.",
    readTime: "10 min read",
    content: [
      "Fairness in machine learning isn't a single metric — it's a family of sometimes-contradictory definitions. Demographic parity, equalized odds, and calibration each capture different aspects of what 'fair' means.",
      "Fairlearn makes it straightforward to measure these metrics across protected groups. The key insight is that you need to define your fairness criteria before training, not after.",
      "SHAP (SHapley Additive exPlanations) bridges the gap between technical model behavior and stakeholder understanding. When a loan application is denied, SHAP can show exactly which features contributed most to that decision.",
      "The combination of Fairlearn for measurement and SHAP for explanation creates a powerful audit toolkit that satisfies both technical teams and compliance officers.",
    ],
    keyPoints: ["Fairness has multiple valid definitions", "Define fairness criteria before training", "SHAP explains individual decisions", "Combine measurement with explanation"]
  },
  {
    id: 4,
    author: "Ijlal ansari",
    image: "https://picsum.photos/400/240?random=13",
    date: "April 2025",
    category: "Data Engineering",
    title: "The 80/20 Data Engineering Curriculum That Actually Works",
    excerpt: "How I designed a 20-hour curriculum covering only the skills that appear in 80% of data engineering roles.",
    readTime: "7 min read",
    content: [
      "After analyzing 200+ data engineering job postings, I noticed a clear pattern: about 20% of skills appeared in 80% of listings. SQL, Python, ETL fundamentals, and basic cloud concepts dominated.",
      "I distilled this into a focused 20-hour curriculum with 8 modules, each targeting a high-frequency skill. No fluff, no edge cases — just the core competencies that employers actually screen for.",
      "To stay accountable, I built an interactive tracker using Next.js and localStorage. It visualizes progress, estimates completion time, and uses spaced repetition principles to reinforce learning.",
      "The result: a structured learning path that gets you interview-ready in weeks instead of months, by ruthlessly cutting everything that doesn't directly impact employability.",
    ],
    keyPoints: ["20% of skills appear in 80% of jobs", "20-hour focused curriculum", "8 modules covering core competencies", "Built-in accountability tracker"]
  },
];
