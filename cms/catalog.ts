import type { Access, CollectionConfig, CollectionSlug, Field, GlobalConfig } from "payload";

export const adminOnly: Access = ({ req }) => req.user?.collection === "administrators";

const text = (name: string): Field => ({ name, type: "text" });
const long = (name: string): Field => ({ name, type: "textarea" });
const number = (name: string): Field => ({ name, type: "number" });
const list = (name: string): Field => ({ name, type: "text", hasMany: true });
const json = (name: string): Field => ({ name, type: "json" });
const fields = (...names: string[]) => names.map(text);
const upload = (name: string, many = false): Field => ({
  name: `${name}Upload`,
  label: many ? "Upload or select gallery images" : `Upload or select ${name}`,
  type: "upload",
  relationTo: "media",
  hasMany: many,
});
const image = (name = "image") => [text(name), upload(name)];
const statuses = (options: string[], defaultValue: string): Field => ({
  name: "status", type: "select", options, defaultValue,
  admin: { position: "sidebar" },
});

const serviceFields = [
  ...fields("title", "icon", "badge"), ...image("iconUrl"), long("summary"), long("body"),
  list("deliverables"), ...fields("link", "href", "linkUrl"),
  statuses(["Published", "Draft"], "Published"),
];

interface ContentCollection {
  key: string;
  slug: CollectionSlug;
  label: string;
  group: string;
  title: string;
  fields: Field[];
  media?: string[];
  identity?: "number" | "string";
}

export const contentCollections: ContentCollection[] = [
  {
    key: "admin-projects", slug: "projects", label: "Projects", group: "Portfolio", title: "title", identity: "string",
    fields: [
      text("title"), long("description"), ...fields("tag", "category"), list("tech"), list("technologies"),
      ...image(), list("gallery"), upload("gallery", true), ...fields("alt", "date", "githubUrl", "liveUrl", "demoUrl", "link"),
      number("stars"), statuses(["Draft", "Active", "Featured"], "Draft"),
    ],
    media: ["image", "gallery"],
  },
  {
    key: "admin-posts", slug: "posts", label: "Articles", group: "Portfolio", title: "title", identity: "number",
    fields: [
      ...fields("title", "author", "category", "date", "readTime"), ...image(), long("excerpt"),
      { name: "content", type: "array", label: "Article paragraphs", fields: [{ name: "value", type: "textarea", label: "Paragraph" }] },
      list("keyPoints"), statuses(["Draft", "Published"], "Draft"),
    ],
    media: ["image"],
  },
  {
    key: "admin-certs", slug: "certifications", label: "Certifications", group: "Portfolio", title: "title", identity: "number",
    fields: [
      ...fields("title", "issuer", "date", "provider", "credentialId", "verificationUrl", "link"),
      long("description"), ...image(), statuses(["Draft", "Active"], "Draft"),
    ],
    media: ["image"],
  },
  {
    key: "admin-demos", slug: "demos", label: "Interactive Demos", group: "Portfolio", title: "title", identity: "number",
    fields: [
      ...fields("title", "tag", "iframeUrl"), long("description"), ...image("iconUrl"), json("config"),
      statuses(["Active", "Maintenance", "Draft"], "Draft"),
    ],
    media: ["iconUrl"],
  },
  { key: "admin-services-jr", slug: "services", label: "Services", group: "Portfolio", title: "title", identity: "number", fields: serviceFields, media: ["iconUrl"] },
  { key: "admin-services", slug: "service-catalog", label: "Extended Services", group: "Portfolio", title: "title", identity: "number", fields: serviceFields, media: ["iconUrl"] },
  {
    key: "admin-experience", slug: "experience", label: "Experience", group: "Background", title: "role",
    fields: [...fields("role", "company", "period"), long("description"), { ...long("desc"), admin: { hidden: true } } as Field, list("technologies")],
  },
  {
    key: "admin-education", slug: "education", label: "Education", group: "Background", title: "degree",
    fields: [...fields("degree", "school", "period"), long("description"), list("achievements")],
  },
  { key: "admin-milestones", slug: "milestones", label: "Milestones", group: "Background", title: "title", fields: [...fields("year", "title"), long("desc")] },
  {
    key: "admin-testimonials", slug: "testimonials", label: "Testimonials", group: "Background", title: "name", identity: "number",
    fields: [...fields("name", "role", "company"), long("quote"), ...image("avatar"), statuses(["Draft", "Published"], "Draft")],
    media: ["avatar"],
  },
  { key: "admin-languages", slug: "languages", label: "Languages", group: "Background", title: "name", fields: [...fields("name", "cefr"), number("level"), long("note"), ...image("flag")], media: ["flag"] },
  { key: "admin-movies", slug: "movies", label: "Movies", group: "Background", title: "title", fields: [...fields("title", "year", "director", "theme", "badge", "border"), long("quote"), ...image()], media: ["image"] },
  { key: "admin-books", slug: "books", label: "Books", group: "Background", title: "title", fields: [...fields("title", "author", "year", "theme", "badge", "border"), long("quote"), long("desc"), ...image()], media: ["image"] },
  { key: "admin-bg-music", slug: "music", label: "Music", group: "Background", title: "title", identity: "number", fields: [...fields("title", "artist"), ...image("url"), statuses(["Active", "Hidden", "Inactive", "Draft"], "Active")], media: ["url"] },
  { key: "admin-core-stack", slug: "core-stack", label: "Core Stack", group: "Technical Profile", title: "name", fields: [...fields("name", "role"), long("desc"), list("tags"), ...image("icon")], media: ["icon"] },
  { key: "admin-cloud-platforms", slug: "cloud-platforms", label: "Cloud Platforms", group: "Technical Profile", title: "name", fields: [
    ...fields("name", "shortName"), long("desc"), ...image("icon"), statuses(["used", "exploring"], "exploring"),
    { name: "services", type: "array", fields: [text("name"), long("desc")] },
  ], media: ["icon"] },
  { key: "admin-skills-radar", slug: "skills-radar", label: "Skills Radar", group: "Technical Profile", title: "name", fields: [...fields("name", "icon"), number("value")] },
  {
    key: "admin-github-repos", slug: "github-repositories", label: "GitHub Repositories", group: "Technical Profile", title: "name",
    fields: [...fields("name", "language", "html_url", "homepage"), long("description"), number("stars"), number("forks")],
  },
];

export const portfolioCollections: CollectionConfig[] = contentCollections.map((catalog) => ({
  slug: catalog.slug,
  labels: { singular: catalog.label, plural: catalog.label },
  admin: {
    group: catalog.group,
    useAsTitle: catalog.title,
    defaultColumns: [catalog.title, ...(catalog.fields.some((field) => "name" in field && field.name === "status") ? ["status"] : []), "updatedAt"],
    ...(catalog.slug === "projects" ? { components: { beforeListTable: ["/cms/ui/SyncGitHub#SyncGitHub"] } } : {}),
  },
  defaultSort: ["position", "id"],
  access: { create: adminOnly, read: adminOnly, update: adminOnly, delete: adminOnly },
  versions: { maxPerDoc: 12 },
  fields: [
    ...catalog.fields,
    { name: "position", type: "number", defaultValue: 1000, index: true, admin: { position: "sidebar" } },
    { name: "migrationKey", type: "text", unique: true, admin: { hidden: true } },
    { name: "legacy", type: "json", admin: { hidden: true } },
  ],
}));

export const settingsFields = {
  "admin-config": "site", "admin-hero": "hero", "admin-availability": "availability",
  "admin-manifesto": "manifesto", "admin-keystats": "keystats", "admin-categories": "categories",
  "admin-skills": "skills", "admin-skills-groups": "skillGroups", "admin-practices": "practices",
  "admin-knowledge": "knowledge", "admin-github-username": "githubUsername",
  "admin-github-repos-offset": "githubReposOffset", "admin-github-stars-offset": "githubStarsOffset",
} as const;

const group = (name: string, label: string, fields: Field[]): Field => ({ name, label, type: "group", fields });

export const portfolioSettings: GlobalConfig = {
  slug: "portfolio-settings",
  label: "Portfolio Settings",
  admin: { group: "Site" },
  access: { read: adminOnly, update: adminOnly },
  versions: { max: 12 },
  fields: [
    { type: "tabs", tabs: [
      { label: "Site", fields: [
        group("site", "Site and SEO", [text("title"), long("description"), text("keywords"), { name: "maintenanceMode", type: "checkbox" }]),
        group("hero", "Hero", [text("label"), list("titles"), list("techTags")]),
        group("availability", "Availability", fields("status", "availableFrom")),
      ] },
      { label: "Profile", fields: [
        group("manifesto", "Manifesto", [text("title"), list("paragraphs")]),
        group("keystats", "Key Stats", [number("projects"), number("hours"), number("taught")]),
        group("categories", "Categories", [list("blog"), list("projects")]),
      ] },
      { label: "Technical Profile", fields: [
        group("skills", "Tools", [{ name: "tools", type: "array", fields: [
          ...fields("name", "level", "icon", "mockup"), number("percentage"), number("progress"), long("desc"),
        ] }]),
        json("skillGroups"), list("practices"), list("knowledge"), text("githubUsername"),
        number("githubReposOffset"), number("githubStarsOffset"),
      ] },
    ] },
    { name: "legacy", type: "json", admin: { hidden: true } },
    { name: "importedAt", type: "date", admin: { hidden: true } },
  ],
};
