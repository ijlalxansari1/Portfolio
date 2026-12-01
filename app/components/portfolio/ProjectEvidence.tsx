import { ExternalLink, Github } from "lucide-react";
import type { CaseStudy } from "../../utils/case-studies";
import { Tags } from "./Shell";

const leaders = [
  ["Benzema", 15],
  ["Lewandowski", 13],
  ["Haller", 11],
  ["Salah", 8],
  ["Mahrez", 7],
  ["Nkunku", 7],
] as const;

export function ScorersChart() {
  return <figure className="pf-chart">
    <figcaption>
      <span className="pf-kicker">2021–22 UEFA Champions League</span>
      <span className="pf-chart-title">Top scorers</span>
      <span className="pf-chart-sub">Goals from the processed player dataset</span>
    </figcaption>
    <ol aria-label="Goals by player" role="list">
      {leaders.map(([name, goals]) => <li key={name}>
        <span>{name}</span><span className="pf-bar-track" aria-hidden="true"><span style={{ width: (goals / 15 * 100) + "%" }} /></span>
        <strong>{goals}</strong>
      </li>)}
    </ol>
  </figure>;
}

export function BankSample({ compact = false }: { compact?: boolean }) {
  return <div className="pf-bank-table" {...(!compact ? { role: "region", "aria-label": "Sample bank market caps", tabIndex: 0 } : {})}>
    <table>
      <caption>Sample market caps <span>· billions</span></caption>
      <thead><tr><th scope="col">Bank</th><th scope="col">USD</th><th scope="col">EUR</th>
        {!compact && <><th scope="col">GBP</th><th scope="col">INR</th></>}
      </tr></thead>
      <tbody>
        <tr><th scope="row">JPMorgan Chase</th><td>432.92</td><td>402.62</td>{!compact && <><td>346.34</td><td>35,910.71</td></>}</tr>
        <tr><th scope="row">Bank of America</th><td>231.52</td><td>215.31</td>{!compact && <><td>185.22</td><td>19,204.58</td></>}</tr>
      </tbody>
    </table>
  </div>;
}

export function UclDataModel() {
  return <figure className="pf-schema">
    <figcaption>PostgreSQL table layout</figcaption>
    <dl>
      <div><dt>ucl_players</dt><dd>Player, club, minutes, goals, assists, distance</dd></div>
      <div><dt>attack_ucl_players</dt><dd>Player, club, assists, dribbles, corners</dd></div>
      <div><dt>defence_ucl_players</dt><dd>Player, club, recoveries, tackles, clearances</dd></div>
    </dl>
  </figure>;
}

export function ProjectLinks({ project, card = false }: { project: CaseStudy; card?: boolean }) {
  return <div className="pf-link-row pf-project-links">
    {card && <a className="pf-button pf-button-accent-quiet" href={"/projects/" + project.slug}
      aria-label={"Read case study for " + project.title}>Read case study</a>}
    <a className={card ? "pf-link" : "pf-button pf-button-primary"} href={project.repository} aria-label={project.title + " on GitHub"}>
      <Github size={17} aria-hidden="true" /> GitHub
    </a>
    {project.demo && <a className={card ? "pf-link" : "pf-button pf-button-outline"} href={project.demo}
      aria-label={project.title + " live demo"}><ExternalLink size={16} aria-hidden="true" /> Live demo</a>}
  </div>;
}

export function ProjectPreview({ project }: { project: CaseStudy }) {
  if (project.slug === "champions-league-etl") return <ScorersChart />;
  if (project.slug === "bank-etl") return <div className="pf-preview-surface pf-preview-bank"><BankSample compact /></div>;
  if (!project.preview) return null;
  const image = project.preview;
  return <div className="pf-preview-surface pf-preview-image">
    <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" />
  </div>;
}

export function ProjectCard({ project, lead = false }: { project: CaseStudy; lead?: boolean }) {
  return <article className={"pf-project" + (lead ? " pf-project-lead" : "")}>
    <div className="pf-project-copy">
      <p className="pf-kicker">{project.category}</p>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      {lead && <div className="pf-project-stat"><strong>{project.metrics[0].value}</strong> {project.metrics[0].label}</div>}
      <Tags items={project.stack} />
      <ProjectLinks project={project} card />
    </div>
    <ProjectPreview project={project} />
  </article>;
}
