import { Award, BookOpen, Download, ExternalLink, FolderKanban, Inbox } from "lucide-react";
import Link from "next/link";
import type { AdminViewServerProps, CollectionSlug, GlobalSlug } from "payload";
import { contentCollections } from "../catalog";
import { getStoreData } from "../content";
import { DashboardDirectory, type DirectoryGroup } from "./DashboardDirectory";

type Destination = {
  label: string;
  slug: CollectionSlug | GlobalSlug;
  global?: true;
  contentKey?: string;
};

const groupNames = ["Site", "Portfolio", "Background", "Technical Profile", "Operations"] as const;
const resources: Record<(typeof groupNames)[number], Destination[]> = {
  Site: [
    { label: "Portfolio Settings", slug: "portfolio-settings", global: true },
    { label: "Administrators", slug: "administrators" },
  ],
  Portfolio: [{ label: "Media Library", slug: "media" }],
  Background: [],
  "Technical Profile": [],
  Operations: [
    { label: "Contact Inbox", slug: "messages" },
    { label: "Activity", slug: "activity" },
    { label: "Analytics Events", slug: "analytics-events" },
    { label: "Historical Analytics", slug: "analytics-summary", global: true },
  ],
};

const metrics = [
  { label: "Published projects", key: "admin-projects", slug: "projects", icon: FolderKanban, tone: "blue" },
  { label: "Published articles", key: "admin-posts", slug: "posts", icon: BookOpen, tone: "violet" },
  { label: "Public certifications", key: "admin-certs", slug: "certifications", icon: Award, tone: "teal" },
] as const;

export async function Dashboard({ initPageResult: { req, visibleEntities } }: AdminViewServerProps) {
  const adminRoute = req.payload.config.routes.admin;
  const collectionPath = (slug: CollectionSlug) => `${adminRoute}/collections/${slug}`;
  const visibleCollections = new Set<string>(visibleEntities.collections);
  const visibleGlobals = new Set<string>(visibleEntities.globals);
  const canReadInbox = visibleCollections.has("messages");

  const [content, inbox] = await Promise.all([
    getStoreData(),
    canReadInbox ? req.payload.count({
      collection: "messages", req, overrideAccess: false, where: { status: { equals: "unread" } },
    }) : undefined,
  ]);

  const publishedCount = (key: string) => Array.isArray(content[key]) ? content[key].length : 0;
  const groups: DirectoryGroup[] = groupNames.map((title) => {
    const destinations: Destination[] = [
      ...contentCollections.filter((item) => item.group === title).map((item) => ({
        label: item.label, slug: item.slug, contentKey: item.key,
      })),
      ...resources[title],
    ];
    return {
      title,
      entries: destinations.filter((item) => item.global ? visibleGlobals.has(item.slug) : visibleCollections.has(item.slug))
        .map((item) => ({
          label: item.label,
          href: `${adminRoute}/${item.global ? "globals" : "collections"}/${item.slug}`,
          count: item.contentKey ? publishedCount(item.contentKey) : undefined,
        })),
    };
  }).filter((group) => group.entries.length > 0);

  const visibleMetrics = metrics.filter(({ slug }) => visibleCollections.has(slug)).map((metric) => ({
    ...metric, value: publishedCount(metric.key),
  }));
  const cards = [
    ...visibleMetrics,
    ...(inbox ? [{ label: "Unread messages", slug: "messages" as const, icon: Inbox, tone: "amber", value: inbox.totalDocs }] : []),
  ];
  const maintenanceMode = Boolean(content["admin-config"]?.maintenanceMode);

  return <div className="dataden-dashboard">
    <section className="dataden-dashboard-hero" aria-labelledby="dataden-dashboard-title">
      <div className="dataden-dashboard-heading">
        <p className="dataden-site-status" data-maintenance={maintenanceMode}><span aria-hidden="true" />
          {maintenanceMode ? "Maintenance mode" : "Public view enabled"}
        </p>
        <h1 id="dataden-dashboard-title">Portfolio dashboard</h1>
        <p>Manage the content on DataDen.</p>
      </div>
      <div className="dataden-dashboard-actions">
        <a className="dataden-dashboard-button dataden-dashboard-button-primary" href="/api/cms-export"
          download aria-describedby="dataden-export-scope">
          <Download size={18} aria-hidden="true" /> Export site content
        </a>
        <a className="dataden-dashboard-button dataden-dashboard-button-secondary" href="/" target="_blank" rel="noopener noreferrer">
          <ExternalLink size={16} aria-hidden="true" /> View portfolio
        </a>
        <span id="dataden-export-scope" className="dataden-sr-only">Downloads published CMS content and media URLs as JSON.</span>
      </div>
    </section>

    {cards.length > 0 && <div className="dataden-dashboard-metrics">
      {cards.map(({ label, slug, icon: Icon, tone, value }) => (
        <Link className="dataden-metric" href={collectionPath(slug)} key={slug}>
          <span className="dataden-metric-icon" data-tone={tone}><Icon size={20} aria-hidden="true" /></span>
          <span className="dataden-metric-copy"><strong>{value}</strong><span>{label}</span></span>
        </Link>
      ))}
    </div>}

    <DashboardDirectory groups={groups} />
  </div>;
}
