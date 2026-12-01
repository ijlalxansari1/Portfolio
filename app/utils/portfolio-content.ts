import { cache } from "react";
import { getStoreData } from "../../cms/content";
import seed from "../api/data/admin-store.json";
import { defaultArticles } from "./defaultArticles";
import { caseStudies, type CaseStudy } from "./case-studies";
import { SITE_OWNER } from "./seo";

export const readPublicContent = cache(async (key: string) => {
  try {
    return (await getStoreData(key))[key];
  } catch (error) {
    console.error("Public portfolio CMS read failed for", key, error);
    // Only the version-controlled public snapshot is available during a CMS outage.
    return undefined;
  }
});

const text = (value: unknown) => typeof value === "string" ? value.trim() : "";

export function webLink(value: unknown) {
  try {
    const url = new URL(text(value));
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    return undefined;
  }
}

export const getCaseStudies = cache(async (): Promise<CaseStudy[]> => {
  const entries = await readPublicContent("admin-projects");
  if (!Array.isArray(entries)) return caseStudies;
  return caseStudies.flatMap((project) => {
    const record = entries.find((entry) => entry?.githubUrl?.replace(/\/$/, "").toLowerCase() === project.repository.toLowerCase()
      || entry?.title?.trim().toLowerCase() === project.title.toLowerCase()
      || seed["admin-projects"].some((original) => original.githubUrl === project.repository && original.id === entry?.id));
    if (!record) return [];
    return [{ ...project, repository: webLink(record.githubUrl) || project.repository, demo: webLink(record.liveUrl) || project.demo }];
  });
});

const featuredExperience = {
  livingpath: {
    role: "Data Management Intern",
    sector: "Senior housing",
    impact: "≈20%",
    measure: "less manual preprocessing effort",
    bullets: [
      "Cleaned and validated senior-housing records to improve consistency for downstream analysis.",
      "Built Python and SQL preprocessing workflows and used GitHub for version control to reduce integration conflicts.",
    ],
    stack: ["Python", "SQL", "Excel", "Git"],
    note: "The résumé attributes the estimated 20% to manual preprocessing effort after the Python and SQL workflow change. Git-based collaboration is a separate contribution.",
  },
  precisetec: {
    role: "Business Intelligence Intern",
    sector: "Automotive analytics",
    impact: "≈30–35%",
    measure: "less processing time and manual reporting effort",
    bullets: [
      "Analyzed 100K+ automotive records to identify vehicle-segment trends.",
      "Built Python and SQL ETL workflows, automated recurring reports, and maintained 5+ Power BI dashboards for KPIs and vehicle-segment analysis.",
    ],
    stack: ["Python", "SQL", "Power BI"],
    note: "The résumé reports about 35% less ETL processing time and 30% less manual reporting effort. The figures refer to two different workflow changes.",
  },
};

export const getBackground = cache(async () => {
  const [work, study, credentials] = await Promise.all([
    readPublicContent("admin-experience"),
    readPublicContent("admin-education"),
    readPublicContent("admin-certs"),
  ]);
  const experience = (Array.isArray(work) ? work : seed["admin-experience"]).filter(Boolean).map((entry) => ({
    company: text(entry.company),
    period: text(entry.period).replace(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b/gi, (m) => m[0].toUpperCase() + m.slice(1).toLowerCase()),
    ...(featuredExperience[text(entry.company).toLowerCase() as keyof typeof featuredExperience] || {
      role: text(entry.role) || text(entry.title),
      sector: "",
      impact: "",
      measure: "",
      bullets: (text(entry.description) || text(entry.desc)).split("\n").filter(Boolean),
      stack: Array.isArray(entry.technologies) ? entry.technologies.map(text).filter(Boolean) : [],
      note: "",
    }),
  })).filter((entry) => entry.company && entry.role);
  const start = (period: string) => Date.parse(period.split(/\s+[–—-]\s+/)[0]);
  experience.sort((a, b) => (start(b.period) || 0) - (start(a.period) || 0));
  const education = (Array.isArray(study) ? study : [
    { degree: "BS in Software Engineering", school: "Karakoram International University", period: "2021–2025" },
  ]).filter(Boolean).map((entry) => ({
    degree: text(entry.degree) || text(entry.title),
    school: text(entry.school) || text(entry.institution),
    period: text(entry.period),
  })).filter((entry) => entry.degree);
  const certifications = (Array.isArray(credentials) ? credentials : seed["admin-certs"]).filter(Boolean).flatMap((entry) => {
    const href = webLink(entry.verificationUrl || entry.verification_url || entry.link);
    const title = text(entry.title);
    return title && href ? [{ title, href, issuer: text(entry.issuer).replace(/\s+,/g, ",") }] : [];
  });
  return { experience, education, certifications };
});

export type PortfolioArticle = {
  id?: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  dateLabel: string;
  tag: string;
  author: string;
  minutes: string;
  content: string[];
  code?: string;
  related: string;
};

const featuredArticles: PortfolioArticle[] = [
  {
    slug: "python-etl-from-csv-to-postgresql",
    title: "From raw CSVs to PostgreSQL with pandas",
    excerpt: "How the Champions League ETL separates extraction, transformation, and loading, and where I would harden each stage.",
    date: "2026-12-01",
    dateLabel: "Dec 1, 2026",
    tag: "ETL",
    author: SITE_OWNER,
    minutes: "2 min read",
    related: "champions-league-etl",
    content: [
      "The UEFA Champions League data arrives as separate CSVs for key stats, attack, and defence. Reading those files into independent DataFrames means each feed can have its own column mapping. I keep the raw files alongside processed CSVs so it is possible to inspect what changed before loading PostgreSQL.",
      "The main transform renames the player and match fields and makes distance numeric. The published script uses a mean to fill missing distances. An alternative is to load nulls alongside a flag and only impute in an analysis view. That preserves the difference between a missing measurement and an estimated value.",
      "The loader uses SQLAlchemy and pandas to write three tables. That is convenient for a snapshot. For a repeatable batch job I would load to staging, verify the expected schema and row counts, and publish the batch in a transaction. Handwritten table definitions are useful once column types and constraints become part of a contract.",
      "I keep a small smoke query near the load step. A leaderboard checks that numeric values survived the trip and gives a reviewer a recognizable output. It complements checks that compare row counts and key coverage with the input.",
    ],
    code: 'SELECT "PLAYER", "CLUB", "GOALS"\nFROM ucl_players\nORDER BY "GOALS" DESC, "PLAYER"\nLIMIT 10;',
  },
  {
    slug: "sql-data-quality-checks",
    title: "SQL checks before publishing a dataset",
    excerpt: "A practical approach to checking grain, missing values, and currency metadata before a reporting table goes live.",
    date: "2026-12-01",
    dateLabel: "Dec 1, 2026",
    tag: "Data quality",
    author: SITE_OWNER,
    minutes: "2 min read",
    related: "bank-etl",
    content: [
      "Start by writing down what one row means. In the bank ETL output, it represents a bank in one ranking snapshot. A duplicate name is worth investigating at that grain. Over multiple snapshots, the same bank should appear again, so the uniqueness check needs a snapshot key.",
      "Check counts on both sides of the load. For this project, CSV and SQLite are two representations of the same result. Compare their row counts and names, then check that each converted market cap matches the rounded product of USD market cap and the documented exchange rate.",
      "Treat metadata as part of the data contract. A date in a ranking URL identifies the ranking snapshot. The FX file needs a date and source of its own before the table can answer historical questions reliably.",
      "Use a simple grouped query on staging to spot blank and duplicate names before publishing. Record the rule, number of failing rows, and sample failures so the next person can diagnose the batch.",
    ],
    code: "SELECT Name, COUNT(*) AS row_count\nFROM Largest_Banks\nGROUP BY Name\nHAVING Name IS NULL OR TRIM(Name) = '' OR COUNT(*) > 1;",
  },
];

const articleSlugs: Record<number, string> = {
  1: "traceflow-trustworthy-data-systems",
  2: "append-only-audit-logs",
  3: "bias-detection-with-fairlearn-and-shap",
  4: "data-engineering-curriculum",
};

function articleDate(label: string) {
  if (/^\d{4}-\d{2}(-\d{2})?$/.test(label)) return label;
  const month = /^([a-z]+) (\d{4})$/i.exec(label);
  const parsed = Date.parse(month ? month[1] + " 1, " + month[2] : label);
  if (!Number.isFinite(parsed)) return "";
  return new Date(parsed).toISOString().slice(0, month ? 7 : 10);
}

export const getArticles = cache(async (): Promise<PortfolioArticle[]> => {
  const posts = await readPublicContent("admin-posts");
  const written: PortfolioArticle[] = (Array.isArray(posts) ? posts : defaultArticles).filter(Boolean).flatMap((post) => {
    const id = Number(post.id);
    const title = text(post.title);
    const excerpt = text(post.excerpt);
    const content = Array.isArray(post.content) ? post.content.map(text).filter(Boolean) : [];
    if (!title || !excerpt || !content.length || !Number.isSafeInteger(id) || id < 1) return [];
    const dateLabel = text(post.date);
    return [{
      id,
      slug: articleSlugs[id] || "article-" + id,
      title, excerpt, dateLabel, content,
      date: articleDate(dateLabel),
      author: text(post.author).toLowerCase() === SITE_OWNER.toLowerCase() ? SITE_OWNER : text(post.author) || SITE_OWNER,
      tag: text(post.category) || "Data engineering",
      minutes: Math.max(1, Math.ceil(content.join(" ").split(/\s+/).length / 220)) + " min read",
      related: id === 3 ? "churn-prediction" : "champions-league-etl",
    }];
  });
  return [...featuredArticles, ...written];
});

export const getMaintenance = cache(async () => Boolean((await readPublicContent("admin-config"))?.maintenanceMode));
