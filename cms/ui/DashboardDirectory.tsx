"use client";

import { BriefcaseBusiness, ChevronRight, CircuitBoard, FolderOpen, Search, Settings, Workflow } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export type DirectoryGroup = {
  title: string;
  entries: { label: string; href: string; count?: number }[];
};

const icons: Record<string, typeof FolderOpen> = {
  Site: Settings,
  Portfolio: FolderOpen,
  Background: BriefcaseBusiness,
  "Technical Profile": CircuitBoard,
  Operations: Workflow,
};

export function DashboardDirectory({ groups }: { groups: DirectoryGroup[] }) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const visible = groups.map((group) => ({
    ...group,
    entries: group.title.toLowerCase().includes(search) ? group.entries : group.entries.filter((entry) =>
      entry.label.toLowerCase().includes(search)),
  })).filter((group) => group.entries.length);

  return <section aria-labelledby="dataden-directory-title" className="dataden-directory">
    <div className="dataden-directory-header">
      <h2 id="dataden-directory-title">Manage content</h2>
      <label className="dataden-directory-search">
        <Search size={17} aria-hidden="true" />
        <span className="dataden-sr-only">Find a collection</span>
        <input type="search" placeholder="Find a collection" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
    </div>
    {visible.length === 0 ? <p className="dataden-directory-empty" role="status">No collections match your search.</p> : (
      <div className="dataden-directory-grid">
        {visible.map(({ title, entries }) => {
          const Icon = icons[title] ?? FolderOpen;
          return <section className="dataden-directory-group" key={title}>
            <h3><Icon size={18} aria-hidden="true" /> {title}</h3>
            <ul>
              {entries.map(({ label, href, count }) => (
                <li key={href}>
                  <Link href={href}>
                    <span className="dataden-directory-label">{label}</span>
                    {count !== undefined && <span className="dataden-directory-count" aria-label={`${count} public records`}>{count}</span>}
                    <ChevronRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>;
        })}
      </div>
    )}
  </section>;
}
