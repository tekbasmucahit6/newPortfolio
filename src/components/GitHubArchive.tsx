import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Code2, Star } from "lucide-react";
import { COPY, Language, PROFILE } from "../data/portfolioData";

interface RepoSummary {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
}

interface GitHubArchiveProps {
  lang: Language;
}

export default function GitHubArchive({ lang }: GitHubArchiveProps) {
  const [open, setOpen] = useState(false);
  const [repos, setRepos] = useState<RepoSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [fetched, setFetched] = useState(false);

  useEffect(() => {
    if (!open || fetched) return;
    let active = true;
    setLoading(true);
    setError(false);

    fetch(
      `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=pushed&direction=desc&per_page=12`
    )
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API error");
        return res.json();
      })
      .then((data: unknown) => {
        if (!active) return;
        if (Array.isArray(data)) {
          const cleaned = (data as RepoSummary[]).filter(
            (r) => !r.name.toLowerCase().startsWith("goit-markup-hw")
          );
          setRepos(cleaned.slice(0, 8));
          setFetched(true);
        } else {
          setError(true);
        }
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [open, fetched]);

  const t = COPY[lang].gallery;

  return (
    <div className="mt-14 pt-8 border-t border-[#F4F1EA]/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="group flex items-center justify-between w-full text-left py-2 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#9A968E] group-hover:text-[#F4F1EA] transition-colors">
            {open ? t.archiveHide : t.archiveToggle}
          </span>
          <span className="font-mono-tech text-[10px] text-[#D97742]">
            github.com/{PROFILE.githubUsername}
          </span>
        </div>
        <ChevronDown
          size={16}
          className={`text-[#9A968E] transition-transform duration-300 ${
            open ? "rotate-180 text-[#D97742]" : ""
          }`}
        />
      </button>

      {open && (
        <div className="mt-6">
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-28 rounded-xl bg-[#111115] border border-[#F4F1EA]/8 animate-pulse"
                />
              ))}
            </div>
          )}

          {!loading && error && (
            <p className="font-mono-tech text-xs text-[#9A968E] py-4">{t.archiveError}</p>
          )}

          {!loading && !error && repos.length === 0 && (
            <p className="font-mono-tech text-xs text-[#9A968E] py-4">{t.archiveEmpty}</p>
          )}

          {!loading && !error && repos.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.homepage || repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between p-5 rounded-xl bg-[#101014] border border-[#F4F1EA]/8 hover:border-[#D97742]/50 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-medium text-[#F4F1EA] group-hover:text-[#D97742] transition-colors truncate">
                        {repo.name}
                      </h4>
                      <ArrowUpRight
                        size={14}
                        className="shrink-0 text-[#64615B] group-hover:text-[#D97742] transition-colors"
                      />
                    </div>
                    <p className="mt-2 text-xs text-[#9A968E] line-clamp-2">
                      {repo.description || (lang === "tr" ? "Açık kaynak depo" : "Open-source repository")}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#F4F1EA]/6 flex items-center justify-between font-mono-tech text-[11px] text-[#64615B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Code2 size={12} />
                      {repo.language || "Web"}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Star size={11} className="text-[#D97742]" />
                      {repo.stargazers_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
