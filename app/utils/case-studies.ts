const github = "https://github.com/ijlalxansari1";

type EvidenceLink = { label: string; href: string };
type Metric = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  repository: string;
  demo?: string;
  stack: string[];
  metrics: Metric[];
  flow: { title: string; detail: string }[];
  sections: { title: string; body: string }[];
  sample?: { label: string; code: string };
  preview?: { src: string; width: number; height: number; alt: string; caption: string };
  evidence: EvidenceLink[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "champions-league-etl",
    title: "Champions League ETL",
    category: "ETL pipeline",
    summary: "Turned three raw Champions League CSVs into PostgreSQL tables for comparing player goals, assists, and distance covered.",
    repository: github + "/ucl-etl-pipeline",
    stack: ["Python", "pandas", "PostgreSQL", "SQL"],
    metrics: [{ value: "747", label: "rows in the main output" }, { value: "3", label: "source CSVs" }],
    flow: [
      { title: "Extract", detail: "Key stats, attack, and defence CSVs" },
      { title: "Transform", detail: "Clean headers and convert distance to numeric" },
      { title: "Load", detail: "Three PostgreSQL tables via SQLAlchemy" },
      { title: "Analyze", detail: "Player rankings and Matplotlib charts" },
    ],
    sections: [
      { title: "Problem and source", body: "The 2021–22 UEFA Champions League player dataset on Kaggle splits statistics across files. I built a Python ETL workflow so an analyst could query the stats in PostgreSQL and compare season totals without cleaning each export by hand." },
      { title: "Cleaning and validation", body: "The pandas scripts drop the serial field from the attack and defence files, align player and match column names, and uppercase headers. The key-stats transform treats a dash as missing in the distance field and fills missing distances with the column mean. I would preserve a missingness flag in a reporting model so an estimate cannot be mistaken for a measured distance." },
      { title: "Data model and output", body: "The current loader replaces three tables: ucl_players (747 rows in the processed CSV), attack_ucl_players (176), and defence_ucl_players (627). The main table holds player, club, position, minutes, matches, goals, assists, and distance. Attack and defence add activity-specific measures. These are separate tables with no declared foreign keys. The repository includes goals, assists, and distance charts generated from the analysis." },
      { title: "What I would change next", body: "Validate headers and numeric ranges before casting, report nulls and duplicate player–club pairs, and add stable player and club identifiers before joining files. I would also separate sample queries from production loads and stage each batch before replacing a published table." },
    ],
    sample: { label: "Example SQL against the loaded schema", code: 'SELECT "PLAYER", "CLUB", "GOALS"\nFROM ucl_players\nORDER BY "GOALS" DESC, "PLAYER"\nLIMIT 10;' },
    preview: { src: "/proof/ucl-scorers.webp", width: 980, height: 588, alt: "Top ten scorers. Benzema leads with 15 goals, followed by Lewandowski with 13 and Haller with 11.", caption: "Original repository output. Goals by player, UEFA Champions League 2021–22." },
    evidence: [
      { label: "Kaggle dataset", href: "https://www.kaggle.com/datasets/azminetoushikwasi/ucl-202122-uefa-champions-league" },
      { label: "Transformation script", href: github + "/ucl-etl-pipeline/blob/HEAD/pipeline/Transform.py" },
      { label: "PostgreSQL loader", href: github + "/ucl-etl-pipeline/blob/HEAD/pipeline/Load.py" },
      { label: "Processed player CSV", href: github + "/ucl-etl-pipeline/blob/HEAD/data/processed/UCL_Processed.csv" },
    ],
  },
  {
    slug: "bank-etl",
    title: "Bank ETL",
    category: "Data integration",
    summary: "Extracted bank market caps from an archived source and standardized them across four currencies for SQL and spreadsheet analysis.",
    repository: github + "/Bank_ETL",
    stack: ["Python", "pandas", "SQLite"],
    metrics: [{ value: "10", label: "banks in the output" }, { value: "4", label: "currencies" }],
    flow: [
      { title: "Extract", detail: "Archived bank rankings table" },
      { title: "Convert", detail: "Local exchange rates for GBP, EUR, and INR" },
      { title: "Publish", detail: "CSV and SQLite outputs" },
    ],
    sections: [
      { title: "Problem and source", body: "A market-cap ranking in USD is difficult to reuse in a report that uses another currency. I extracted the bank names and USD values from a September 8, 2023 Internet Archive snapshot of Wikipedia’s list of largest banks." },
      { title: "Transformation", body: "Beautiful Soup locates the HTML table and strips surrounding whitespace. pandas casts USD market caps to floats. The transform multiplies the values by GBP, EUR, and INR rates from a checked-in CSV and rounds each result to two decimal places. The archive URL timestamps the ranking snapshot. The rates file records currencies and values, with no rate date or provider." },
      { title: "Data model and result", body: "The CSV export and the SQLite table Largest_Banks contain one row per bank with its name and four market-cap columns in billions. The same table supports a quick comparison across banks or an aggregate in the report currency. The script also writes a timestamped log of the ETL stages." },
      { title: "What I would change next", body: "Add a table-structure check, unique bank-name check, finite positive rates, and reconciliation between the CSV and SQLite outputs. A versioned FX table with rate dates and source attribution would make comparisons across snapshots reproducible." },
    ],
    sample: { label: "Example SQLite query", code: "SELECT Name, MC_EUR_Billion\nFROM Largest_Banks\nORDER BY MC_EUR_Billion DESC\nLIMIT 5;" },
    evidence: [
      { label: "ETL script", href: github + "/Bank_ETL/blob/HEAD/banks_project.py" },
      { label: "Results CSV", href: github + "/Bank_ETL/blob/HEAD/Largest_banks_data.csv" },
      { label: "Exchange rate file", href: github + "/Bank_ETL/blob/HEAD/exchange_rate.csv" },
    ],
  },
  {
    slug: "aether",
    title: "Aether",
    category: "Analytics workspace",
    summary: "Built a browser-based workspace for importing data, checking it, querying it with SQL, and building dashboards.",
    repository: github + "/Aether",
    demo: "https://aether-blond-nine.vercel.app/",
    stack: ["Next.js", "TypeScript", "DuckDB-Wasm"],
    metrics: [{ value: "DuckDB", label: "in-browser SQL engine" }],
    flow: [
      { title: "Import", detail: "Start with a file, sample, or connector" },
      { title: "Clean", detail: "Inspect columns and prepare data" },
      { title: "Analyze", detail: "Run queries in a DuckDB worker" },
      { title: "Share", detail: "Build charts or export results" },
    ],
    sections: [
      { title: "Problem and audience", body: "A small analytics task can require switching between a spreadsheet, a SQL client, and a charting tool. I built Aether as a single workspace for analysts and learners who want to inspect and understand a dataset in the browser." },
      { title: "Workflow and interface", body: "The workspace guides users through ingestion, inspection, cleaning, analysis, and dashboards. The frontend is built with Next.js and TypeScript. The repository includes stage components, sample data, and API routes for workspaces, connectors, and exports." },
      { title: "Execution and storage", body: "DuckDB-Wasm runs SQL in a browser worker. A helper registers rows as JSON, creates a DuckDB table, and can export it as Parquet. The source also includes an adapter that writes dataset JSON files to the local filesystem. Local files need durable storage before they can support a reliable shared deployment." },
      { title: "Outcome and roadmap", body: "The MVP brings the core workflow into one interface. Next I would document a reproducible sample run, benchmark row counts and browser memory, and add durable storage before promoting multi-user or large-dataset workflows." },
    ],
    sample: { label: "Example SQL after registering a dataset", code: "SELECT COUNT(*) AS row_count\nFROM imported_dataset;" },
    preview: { src: "/proof/aether-workspace.webp", width: 1100, height: 667, alt: "Aether’s live landing screen with an import control and an entry point to the data pipeline.", caption: "The public browser-based Aether MVP and its entry point to the pipeline." },
    evidence: [
      { label: "DuckDB worker implementation", href: github + "/Aether/blob/HEAD/lib/duckdbUtils.ts" },
      { label: "Pipeline stage components", href: github + "/Aether/tree/HEAD/components/stages" },
      { label: "Local dataset adapter", href: github + "/Aether/blob/HEAD/lib/db.ts" },
    ],
  },
  {
    slug: "churn-prediction",
    title: "Predicting churn with ML and DL",
    category: "Applied ML",
    summary: "Compared classical models with an LSTM and MLP using early activity to predict churn in a language-learning dataset.",
    repository: github + "/Predicting-Churn-using-ML-and-DL",
    stack: ["Python", "pandas", "scikit-learn", "Jupyter"],
    metrics: [{ value: "0.920", label: "reported LSTM test ROC AUC" }, { value: "2,580", label: "users in the feature table" }],
    flow: [
      { title: "Parse", detail: "SLAM session records" },
      { title: "Prepare", detail: "First 14 days of features and churn labels" },
      { title: "Train", detail: "Classical baselines, MLP, and LSTM" },
      { title: "Evaluate", detail: "Precision, recall, F1, and ROC AUC" },
    ],
    sections: [
      { title: "Problem and target", body: "The thesis explores whether early usage can flag a learner at risk of disengaging. The notebooks parse the English–Spanish SLAM training file, and define churn as no observed valid session after day 14. That definition measures activity within the dataset’s observation window." },
      { title: "Preprocessing and features", body: "I parsed session metadata, converted days and durations to numeric values, and filtered invalid durations and outliers. The feature table aggregates days 1–14 into activity counts, total and average time, session type, and client usage. The saved notebook shows 2,580 labeled users." },
      { title: "Evaluation and interpretation", body: "The repository compares models including logistic regression, random forest, gradient boosting, MLP, and LSTM. In the saved comparison, LSTM test F1 is 0.889 and ROC AUC is 0.920. Precision, recall, and the confusion matrix show the error tradeoff that accuracy alone would hide when the churn classes differ in size." },
      { title: "Limitations and next steps", body: "These are results from the project’s held-out test data. Before using scores for interventions, I would validate on later cohorts, check calibration and error rates by cohort, and use permutation importance on a baseline to see which features remain useful out of sample." },
    ],
    sample: { label: "User-level churn label", code: 'user_last_day = df_cleaned.groupby("user_id")["days"].max()\nchurn_labels = (user_last_day <= 14).astype(int)' },
    preview: { src: "/proof/churn-confusion-matrix.webp", width: 600, height: 500, alt: "LSTM confusion matrix showing predicted and observed churn classes.", caption: "LSTM confusion matrix from the saved evaluation artifacts." },
    evidence: [
      { label: "Feature and target notebook", href: github + "/Predicting-Churn-using-ML-and-DL/blob/HEAD/notebooks/02_preprocessing_feature_eng.ipynb" },
      { label: "Final summary notebook", href: github + "/Predicting-Churn-using-ML-and-DL/blob/HEAD/notebooks/07_final_summary_report.ipynb" },
      { label: "Saved test metric comparison", href: github + "/Predicting-Churn-using-ML-and-DL/blob/HEAD/outputs/results/final_model_comparison_full.csv" },
    ],
  },
  {
    slug: "dataden-portfolio",
    title: "DataDen portfolio",
    category: "Technical portfolio",
    summary: "A responsive portfolio that puts source code, project evidence, experience, and technical writing within reach of recruiters.",
    repository: github + "/Portfolio",
    demo: "https://dataden.vercel.app/",
    stack: ["Next.js", "TypeScript", "Payload CMS"],
    metrics: [],
    flow: [
      { title: "Content", detail: "Published CMS records and project artifacts" },
      { title: "Render", detail: "Server-rendered pages and route metadata" },
      { title: "Browse", detail: "Projects, writing, résumé, and contact" },
    ],
    sections: [
      { title: "Design goal", body: "I built DataDen to give hiring teams a fast path from a short professional summary to real evidence. The homepage brings the résumé and email up front, while individual case studies explain how the work was built." },
      { title: "Implementation", body: "The portfolio uses the Next.js App Router, TypeScript, and Payload CMS. The public view uses a fluid grid, server-rendered content, semantic landmarks, keyboard focus styles, and descriptive image alternatives." },
      { title: "Discovery and performance", body: "Project and article routes have canonical URLs and individual metadata. The homepage can be read without JavaScript. Project visuals use WebP with declared sizes, and a single local variable font is preloaded." },
      { title: "Next steps", body: "Track production Core Web Vitals after release and periodically verify links, résumé details, and project artifacts." },
    ],
    preview: { src: "/proof/dataden-home.webp", width: 1080, height: 750, alt: "DataDen desktop homepage with Ijlal Ansari’s introduction, project navigation, and résumé and email actions.", caption: "Desktop preview of the recruiter-focused redesign." },
    evidence: [],
  },
];

export const featuredCases = caseStudies.slice(0, 3);

export const journey = {
  url: github + "/Data-engineering-journey",
  summary: "Practice repository covering a Netflix cleanup pipeline and SQLite output, Python API exercises, pandas transformations, and early Champions League analysis.",
};
