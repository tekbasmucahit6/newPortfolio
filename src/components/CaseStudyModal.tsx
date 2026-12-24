import { useEffect } from "react";
import { ArrowUpRight, Code2, X } from "lucide-react";
import { COPY, Language, ProjectItem } from "../data/portfolioData";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
}

export default function CaseStudyModal({ project, lang, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const t = COPY[lang].modal;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8 bg-[#070709]/86 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#101014] border border-[#F4F1EA]/14 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-8 py-4 bg-[#101014]/92 backdrop-blur-md border-b border-[#F4F1EA]/10">
          <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.2em] uppercase">
            <span className="text-[#D97742]">{project.index} / CASE STUDY</span>
            <span className="text-[#64615B]">·</span>
            <span className="text-[#9A968E]">{project.badge[lang]}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-2 rounded-full border border-[#F4F1EA]/14 text-[#9A968E] hover:text-[#F4F1EA] hover:border-[#F4F1EA]/35 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Hero Artwork */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#070709] border-b border-[#F4F1EA]/10">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-transparent opacity-70" />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <h3
                id="case-study-title"
                className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F4F1EA]"
              >
                {project.title}
              </h3>
              <p className="mt-2.5 text-base text-[#9A968E] max-w-2xl">
                {project.tagline[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F4F1EA] text-[#070709] text-sm font-medium hover:bg-[#D97742] hover:text-[#F4F1EA] transition-colors"
                >
                  <span>{t.visitLive}</span>
                  <ArrowUpRight size={16} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#F4F1EA]/18 text-[#F4F1EA] text-sm hover:border-[#D97742] transition-colors"
                >
                  <Code2 size={15} />
                  <span>{t.viewCode}</span>
                </a>
              )}
            </div>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-y border-[#F4F1EA]/10">
            <div>
              <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#64615B] uppercase">
                {t.role}
              </div>
              <div className="mt-1 text-sm text-[#F4F1EA]">{project.role[lang]}</div>
            </div>
            {project.metrics.slice(0, 2).map((m) => (
              <div key={m.value}>
                <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#64615B] uppercase">
                  {m.label[lang]}
                </div>
                <div className="mt-1 text-sm text-[#F4F1EA]">{m.value}</div>
              </div>
            ))}
          </div>

          {/* Overview & Architecture */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2.5">
              <h4 className="font-mono-tech text-[11px] tracking-[0.2em] text-[#D97742] uppercase">
                {t.overview}
              </h4>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#F4F1EA]/85">
                {project.summary[lang]}
              </p>
            </div>
            <div className="space-y-2.5">
              <h4 className="font-mono-tech text-[11px] tracking-[0.2em] text-[#D97742] uppercase">
                {t.architecture}
              </h4>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#9A968E]">
                {project.architecture[lang]}
              </p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-3 pt-2">
            <h4 className="font-mono-tech text-[11px] tracking-[0.2em] text-[#64615B] uppercase">
              {t.stack}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech text-xs px-3 py-1.5 rounded-full bg-[#17171C] border border-[#F4F1EA]/10 text-[#F4F1EA]/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
