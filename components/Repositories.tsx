"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { social } from "@/data/content";
type Repo = {
  name: string;
  description: string | null;
  fork: boolean;
  archived: boolean;
  language: string;
  updated_at: string;
  stargazers_count: number;
};
const picks = ["cv", "security-dashboard", "Reid", "web-B", "coffee", "oxia"];
const exclude = ["----", "ay", "E_MC2", "AI"];
const cache = "ali.repos.v2";
export default function Repositories({ ar }: { ar: boolean }) {
  const section = useRef<HTMLElement>(null);
  const [list, set] = useState<Repo[] | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      let saved: Repo[] = [];
      try {
        const hit = JSON.parse(localStorage.getItem(cache) || "null");
        if (Array.isArray(hit?.items)) {
          saved = hit.items;
          if (Date.now() - hit.date < 3600000) {
            set(saved);
            return;
          }
        }
      } catch {}
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const r = await fetch(
          "https://api.github.com/users/accelerator007/repos?per_page=100&sort=updated&type=owner",
          { signal: controller.signal },
        );
        if (!r.ok) throw Error();
        const data: Repo[] = await r.json();
        const rank = (r: Repo) =>
          picks.includes(r.name) ? picks.indexOf(r.name) : 100;
        const items = data
          .filter(
            (x) =>
              !x.fork &&
              !x.archived &&
              !exclude.includes(x.name) &&
              (rank(x) < 100 || x.description),
          )
          .sort((a, b) => rank(a) - rank(b))
          .slice(0, 6);
        set(items);
        try {
          localStorage.setItem(
            cache,
            JSON.stringify({ date: Date.now(), items }),
          );
        } catch {}
      } catch {
        set(saved);
      } finally {
        clearTimeout(timeout);
      }
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          obs.disconnect();
          refresh();
        }
      },
      { rootMargin: "450px" },
    );
    obs.observe(section.current!);
    return () => {
      obs.disconnect();
      controller.abort();
    };
  }, []);
  return (
    <section id="github" className="wrap" ref={section}>
      <div className="row">
        <h2>GitHub</h2>
        <a className="link" href={social.GitHub + "?tab=repositories"}>
          {ar ? "كل المستودعات" : "All repositories"} <ArrowUpRight />
        </a>
      </div>
      <div className="grid">
        {list?.map((r) => (
          <a
            className="tile"
            key={r.name}
            href={social.GitHub + "/" + encodeURIComponent(r.name)}
          >
            <h3 dir="ltr">
              {r.name} <ArrowUpRight size={18} />
            </h3>
            {r.description && <p dir="auto">{r.description}</p>}
            <small dir="ltr">
              {r.language && r.language + " ·"} <Star size={12} />{" "}
              {r.stargazers_count} ·{" "}
              {new Date(r.updated_at).toLocaleDateString(
                ar ? "ar-OM" : "en-GB",
              )}
            </small>
          </a>
        ))}
      </div>
      {!list ? (
        <p>{ar ? "تحميل المستودعات…" : "Loading repositories…"}</p>
      ) : !list.length ? (
        <p>
          {ar
            ? "تصفح المستودعات مباشرة على GitHub."
            : "Browse the projects directly on GitHub."}
        </p>
      ) : null}
    </section>
  );
}
