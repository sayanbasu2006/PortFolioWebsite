"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ProfileSnapshot, RatingPoint, Resource } from "@/lib/server/profile-feeds.mjs";

let snapshotRequest: Promise<ProfileSnapshot> | null = null;

function requestSnapshot() {
  snapshotRequest ??= fetch("/api/profiles", { signal: AbortSignal.timeout(28_000) })
    .then(response => {
      if (!response.ok) throw new Error("Profiles unavailable");
      return response.json() as Promise<ProfileSnapshot>;
    }).catch(error => {
      snapshotRequest = null;
      throw error;
    });
  return snapshotRequest;
}

const dayFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });
const timestampFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });
const dateText = (iso: string) => dayFormat.format(new Date(iso));

function SourceState<T>({ resource }: { resource: Resource<T> }) {
  if (!resource.updatedAt) return <p className="profile-source">
    {resource.reason === "rate-limited" ? "Provider rate limit reached." : "Temporarily unavailable."}
  </p>;
  return <p className="profile-source">
    {resource.stale ? "Cached data · " : ""}Updated <time dateTime={resource.updatedAt}>{timestampFormat.format(new Date(resource.updatedAt))} UTC</time>
  </p>;
}

function RatingChart({ points }: { points: RatingPoint[] }) {
  const [selected, setSelected] = useState(points.length - 1);
  const id = useId();
  const point = points[selected] ?? points[points.length - 1];
  const high = Math.ceil((Math.max(...points.map(entry => entry.rating)) + 1) / 100) * 100;
  const low = Math.max(0, Math.floor((Math.min(...points.map(entry => entry.rating)) - 1) / 100) * 100);
  const start = Date.parse(points[0].date);
  const end = Date.parse(points[points.length - 1].date);
  const x = (entry: RatingPoint) => start === end ? 250 : 52 + 404 * (Date.parse(entry.date) - start) / (end - start);
  const y = (entry: RatingPoint) => 151 - 119 * (entry.rating - low) / (high - low);
  const coords = points.map(entry => `${x(entry)},${y(entry)}`).join(" ");
  const ticks = [high, Math.round((low + high) / 2), low];

  return <figure className="rating-chart">
    <figcaption>Codeforces rating history</figcaption>
    <svg viewBox="0 0 480 194" role="img" aria-labelledby={`${id}-title ${id}-description`}>
      <title id={`${id}-title`}>Codeforces contest ratings over time</title>
      <desc id={`${id}-description`}>Time runs horizontally and rating points run vertically. Use the contest selector or data table to inspect exact values.</desc>
      {ticks.map((tick, index) => {
        const line = 32 + index * 59.5;
        return <g key={tick}><line x1="52" x2="456" y1={line} y2={line} /><text x="45" y={line + 4} textAnchor="end">{tick}</text></g>;
      })}
      <text x="8" y="15">Rating</text>
      <text x="52" y="177">{dateText(points[0].date)}</text>
      {start !== end && <text x="456" y="177" textAnchor="end">{dateText(points[points.length - 1].date)}</text>}
      <polyline points={coords} />
      <circle cx={x(point)} cy={y(point)} r="5"><title>{point.name}, {point.rating} on {dateText(point.date)}</title></circle>
    </svg>
    <label htmlFor={`${id}-contest`}>Inspect a rated contest</label>
    <select id={`${id}-contest`} value={selected} onChange={event => setSelected(Number(event.target.value))}>
      {points.map((entry, index) => <option key={`${entry.id}-${entry.date}`} value={index}>{dateText(entry.date)} · {entry.name}</option>)}
    </select>
    <output aria-live="polite">{point.rating} rating · {point.change > 0 ? "+" : ""}{point.change} change · Rank {point.rank}</output>
    <details>
      <summary>Rating data table</summary>
      <div className="rating-table-wrap" tabIndex={0} role="region" aria-label="Scrollable contest rating table">
        <table>
          <thead><tr><th scope="col">Contest</th><th scope="col">Date</th><th scope="col">Rank</th><th scope="col">Rating</th><th scope="col">Change</th></tr></thead>
          <tbody>{points.map(entry => <tr key={`${entry.id}-${entry.date}`}>
            <th scope="row">{entry.name}</th><td>{dateText(entry.date)}</td><td>{entry.rank}</td><td>{entry.rating}</td><td>{entry.change}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </details>
  </figure>;
}

function GitHubStats({ data }: { data: ProfileSnapshot["github"] }) {
  return <>
    <dl><div><dt>Public repositories</dt><dd>{data.account.data?.publicRepositories ?? "Unavailable"}</dd></div></dl>
    <SourceState resource={data.account} />
    <h5>Selected repositories</h5>
    {data.repositories.data && (data.repositories.data.length
      ? <ul className="profile-evidence-list">{data.repositories.data.map(repo => <li key={repo.name}>
        <a href={repo.href}>{repo.name}</a>
        {repo.description && <p>{repo.description}</p>}
        <small>{repo.language || "Language unavailable"} · {repo.stars} {repo.stars === 1 ? "star" : "stars"}</small>
      </li>)}</ul>
      : <p>No recent non-fork repositories in the returned list.</p>)}
    <SourceState resource={data.repositories} />
    <h5>Recent public activity</h5>
    {data.activity.data && (data.activity.data.length
      ? <ul className="profile-evidence-list">{data.activity.data.map((event, index) => <li key={`${event.date}-${index}`}>
        {event.action} · {event.name}<br /><time dateTime={event.date}>{dateText(event.date)}</time>
      </li>)}</ul>
      : <p>No recent public events returned.</p>)}
    <SourceState resource={data.activity} />
  </>;
}

function CodeforcesStats({ data }: { data: ProfileSnapshot["codeforces"] }) {
  const history = data.ratingHistory.data;
  const submission = data.submissions.data;
  return <>
    <dl>
      <div><dt>Current rating</dt><dd>{data.user.data?.rating ?? "Unavailable"}</dd></div>
      <div><dt>Maximum rating</dt><dd>{data.user.data?.maximumRating ?? "Unavailable"}</dd></div>
      <div><dt>Rank</dt><dd>{data.user.data?.rank ?? "Unavailable"}</dd></div>
    </dl>
    <SourceState resource={data.user} />
    <dl><div><dt>Rated contests</dt><dd>{history?.length ?? "Unavailable"}</dd></div></dl>
    <SourceState resource={data.ratingHistory} />
    {history && (history.length ? <RatingChart points={history} /> : <p>No rated contests returned.</p>)}
    <h5>Submissions{submission ? ` · latest ${submission.sampled}` : ""}</h5>
    {submission && <>
      <dl>
        <div><dt>Accepted submissions</dt><dd>{submission.accepted}</dd></div>
        <div><dt>Distinct problems solved in sample</dt><dd>{submission.uniqueSolved}</dd></div>
      </dl>
      <p className="profile-source">Counts cover up to 500 recent submissions. Distinct problems use Codeforces problem identifiers.</p>
      {submission.unmappedAccepted > 0 && <p className="profile-source">{submission.unmappedAccepted} accepted submission(s) lacked a usable problem identifier.</p>}
      <h5>Recent accepted submissions</h5>
      {submission.recent.length ? <ul className="profile-evidence-list">{submission.recent.map(entry => <li key={entry.id}>
        {entry.href ? <a href={entry.href}>{entry.name}</a> : entry.name} · <time dateTime={entry.date}>{dateText(entry.date)}</time>
      </li>)}</ul> : <p>No accepted submissions in the sample.</p>}
    </>}
    <SourceState resource={data.submissions} />
  </>;
}

export function ProfileStatistics({ platform }: { platform: string }) {
  const container = useRef<HTMLDetailsElement>(null);
  const [snapshot, setSnapshot] = useState<ProfileSnapshot | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "unavailable">("idle");
  const supported = platform === "GitHub" || platform === "Codeforces";

  useEffect(() => {
    const element = container.current;
    if (!element || !supported) return;
    let active = true;
    function load() {
      if (!element?.open) return;
      setState("loading");
      requestSnapshot().then(data => {
        if (active) setSnapshot(data);
      }).catch(() => { if (active) setState("unavailable"); });
    }
    element.addEventListener("toggle", load);
    load();
    return () => { active = false; element.removeEventListener("toggle", load); };
  }, [supported]);

  return <details className="profile-register" ref={container}>
    <summary>Activity and statistics</summary>
    <div className="profile-statistics">
      {!supported ? <p>Live statistics are unavailable here. View the public LeetCode profile for current activity.</p> :
        snapshot ? (platform === "GitHub" ? <GitHubStats data={snapshot.github} /> : <CodeforcesStats data={snapshot.codeforces} />) :
          <p role="status">{state === "unavailable" ? "Statistics are temporarily unavailable. The public profile is still accessible." : "Loading public statistics…"}</p>}
    </div>
  </details>;
}
