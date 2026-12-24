import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  CAPABILITIES,
  COPY,
  Language,
  PROFILE,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
} from "./data/portfolioData";
import HeroMonolithCanvas from "./three/HeroMonolithCanvas";
import SpatialGalleryCanvas from "./three/SpatialGalleryCanvas";
import ArchitectureLayersCanvas from "./three/ArchitectureLayersCanvas";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Header from "./components/Header";
import CaseStudyModal from "./components/CaseStudyModal";
import GitHubArchive from "./components/GitHubArchive";
import ContactSection from "./components/ContactSection";

export default function App() {
  const [lang, setLang] = useState<Language>("tr");
  const [heroReady, setHeroReady] = useState(false);
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeLayer, setActiveLayer] = useState(0);
  const [cursorMode, setCursorMode] = useState<"default" | "drag" | "view">("default");

  const lenisRef = useRef<Lenis | null>(null);

  // Sync <html lang> and page title
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "tr"
        ? "Mücahit Tekbaş — Dijital Mimari & Etkileşimli Mühendislik"
        : "Mücahit Tekbaş — Digital Architecture & Interactive Engineering";
  }, [lang]);

  // Lenis buttery smooth scroll
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Editorial scroll reveal observer
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-up");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filteredProjects = useMemo(() => {
    if (category === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  useEffect(() => {
    setGalleryIndex(0);
  }, [category]);

  const currentProject =
    filteredProjects[Math.min(galleryIndex, filteredProjects.length - 1)] ??
    PROJECTS[0];

  const handleHeroReady = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: id === "hero" ? 0 : -40 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handlePrevProject = () => {
    setGalleryIndex((prev) => (prev > 0 ? prev - 1 : filteredProjects.length - 1));
  };

  const handleNextProject = () => {
    setGalleryIndex((prev) => (prev < filteredProjects.length - 1 ? prev + 1 : 0));
  };

  const t = COPY[lang];
  const progressRatio =
    filteredProjects.length > 1
      ? galleryIndex / (filteredProjects.length - 1)
      : 1;
  const dialCircumference = 2 * Math.PI * 30;

  return (
    <div className="film-grain relative min-h-screen bg-[#070709] text-[#F4F1EA]">
      <Preloader ready={heroReady} lang={lang} />
      <CustomCursor mode={cursorMode} />
      <Header lang={lang} onToggleLang={setLang} onNavigate={handleNavigate} />

      <main>
        {/* ================================================================
            ACT I — SCULPTURAL THREE.JS MONOLITH HERO
        ================================================================ */}
        <section
          id="hero"
          className="relative min-h-screen flex flex-col justify-between pt-20 pb-6 overflow-hidden"
        >
          {/* Warm atmospheric obsidian depth backdrop */}
          <div className="absolute inset-0 obsidian-vignette pointer-events-none" />

          {/* Live Interactive Three.js Twisted Obsidian Monolith */}
          <HeroMonolithCanvas onReady={handleHeroReady} />

          {/* Top spacer for balanced monumental centering */}
          <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-10 pt-3 sm:pt-5">
            <p className="font-mono-tech text-[11px] tracking-[0.24em] uppercase text-[#9A968E]">
              {t.hero.eyebrow}
            </p>
          </div>

          {/* Monumental Editorial Display Typography interwoven over 3D sculpture */}
          <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-10 my-auto py-4 pointer-events-none">
            <h1 className="select-none">
              <span className="block text-[clamp(2.4rem,6.3vw,5.9rem)] font-semibold tracking-[-0.04em] leading-[0.96] text-[#F4F1EA] drop-shadow-[0_12px_36px_rgba(7,7,9,0.78)]">
                {t.hero.line1}
              </span>
              <span className="block mt-1 sm:mt-2 font-serif-editorial italic font-normal text-[clamp(2.35rem,6vw,5.6rem)] tracking-[-0.02em] leading-[1.0] text-[#F4F1EA]/95 drop-shadow-[0_12px_36px_rgba(7,7,9,0.78)]">
                {t.hero.line2}
              </span>
            </h1>
          </div>

          {/* Bottom Editorial Bar: Value Prop + CTAs + Spatial Telemetry */}
          <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-5 border-b border-[#F4F1EA]/10">
              <div className="space-y-4 max-w-md">
                <p className="text-sm sm:text-[15px] text-[#9A968E] leading-relaxed">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => handleNavigate("works")}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#F4F1EA] text-[#070709] text-sm font-medium hover:bg-[#D97742] hover:text-[#F4F1EA] transition-colors duration-300 cursor-pointer"
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <ArrowUpRight size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavigate("contact")}
                    className="editorial-link text-sm text-[#F4F1EA]/90 hover:text-[#F4F1EA] transition-colors cursor-pointer"
                  >
                    <span>{t.hero.ctaSecondary}</span>
                    <ArrowRight size={15} className="text-[#D97742]" />
                  </button>
                </div>
              </div>

              <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-2 font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#9A968E]">
                <span>{t.hero.telemetry}</span>
                <button
                  type="button"
                  onClick={() => handleNavigate("works")}
                  className="inline-flex items-center gap-2 text-[#F4F1EA]/80 hover:text-[#D97742] transition-colors cursor-pointer"
                >
                  <span>{t.hero.scroll}</span>
                  <ArrowDown size={13} className="text-[#D97742]" />
                </button>
              </div>
            </div>

            {/* Social Micro-Footer inside Hero */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#64615B]">
              <div className="flex items-center gap-6">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F1EA] transition-colors"
                >
                  GITHUB
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F1EA] transition-colors"
                >
                  LINKEDIN
                </a>
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F1EA] transition-colors"
                >
                  INSTAGRAM
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-[#D97742] transition-colors hidden sm:inline"
                >
                  {PROFILE.email}
                </a>
              </div>
              <span className="hidden sm:inline">{t.hero.hint}</span>
            </div>
          </div>
        </section>

        {/* ================================================================
            ACT II — CURVED 3D SPATIAL PROJECT EXHIBITION GALLERY
        ================================================================ */}
        <section
          id="works"
          className="relative py-24 sm:py-32 border-t border-[#F4F1EA]/10 overflow-hidden"
        >
          <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
            {/* Gallery Header & Category Filter */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 reveal-up">
              <div>
                <div className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#D97742]">
                  {t.gallery.sectionIndex}
                </div>
                <h2 className="mt-2 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F4F1EA]">
                  {t.gallery.sectionTitle}
                </h2>
              </div>

              <div
                className="flex flex-wrap items-center gap-2 sm:gap-5 font-mono-tech text-xs tracking-[0.14em]"
                role="tablist"
                aria-label="Project categories"
              >
                {(["all", "web", "mobile", "game"] as ProjectCategory[]).map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(cat)}
                      className={`relative px-2 py-1.5 transition-colors cursor-pointer ${
                        active ? "text-[#F4F1EA]" : "text-[#64615B] hover:text-[#9A968E]"
                      }`}
                    >
                      {t.gallery.filters[cat]}
                      {active && (
                        <span className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-1 h-1 rounded-full bg-[#D97742]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Full-bleed Three.js Spatial Curved Exhibition Canvas */}
          <div className="w-full">
            <SpatialGalleryCanvas
              projects={filteredProjects}
              activeIndex={galleryIndex}
              onActiveIndexChange={setGalleryIndex}
              onSelectProject={setSelectedProject}
              onCursorMode={setCursorMode}
            />
          </div>

          {/* Active Project Caption + Circular Dial + Prev/Next */}
          <div className="max-w-[1400px] mx-auto px-5 sm:px-10 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 pt-6 border-t border-[#F4F1EA]/10">
              {/* Active Project Details */}
              <div className="md:col-span-5 space-y-2.5">
                <div className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#D97742]">
                  {String(galleryIndex + 1).padStart(2, "0")} /{" "}
                  {String(filteredProjects.length).padStart(2, "0")} —{" "}
                  {currentProject.badge[lang]}
                </div>
                <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#F4F1EA]">
                  {currentProject.title}
                </h3>
                <p className="text-sm text-[#9A968E] max-w-md">
                  {currentProject.tagline[lang]}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(currentProject)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D97742]/70 text-xs font-mono-tech tracking-[0.14em] uppercase text-[#F4F1EA] hover:bg-[#D97742] transition-colors cursor-pointer"
                  >
                    <span>{t.gallery.openCase}</span>
                    <ArrowUpRight size={14} />
                  </button>

                  {currentProject.liveUrl && (
                    <a
                      href={currentProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-xs font-mono-tech tracking-[0.14em] uppercase text-[#9A968E] hover:text-[#F4F1EA] transition-colors"
                    >
                      <span>{t.gallery.liveDemo}</span>
                      <ArrowUpRight size={13} className="text-[#D97742]" />
                    </a>
                  )}
                </div>
              </div>

              {/* Center Architectural Dial */}
              <div className="md:col-span-3 flex flex-col items-center justify-center">
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-20 h-20 -rotate-90" viewBox="0 0 72 72">
                    <circle
                      cx="36"
                      cy="36"
                      r="30"
                      fill="none"
                      stroke="rgba(244,241,234,0.1)"
                      strokeWidth="1"
                      strokeDasharray="2 4"
                    />
                    <circle
                      cx="36"
                      cy="36"
                      r="30"
                      fill="none"
                      stroke="#D97742"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeDasharray={dialCircumference}
                      strokeDashoffset={dialCircumference * (1 - Math.max(0.08, progressRatio))}
                      className="transition-all duration-500 ease-out"
                    />
                  </svg>
                  <span className="absolute font-mono-tech text-[9px] tracking-[0.16em] text-[#9A968E] text-center leading-tight">
                    3D
                    <br />
                    STAGE
                  </span>
                </div>
                <span className="mt-2 font-mono-tech text-[10px] tracking-[0.2em] text-[#64615B]">
                  {t.gallery.dragHint}
                </span>
              </div>

              {/* Right Prev/Next & Index Dots */}
              <div className="md:col-span-4 flex flex-col items-start md:items-end gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrevProject}
                    aria-label={t.gallery.prev}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F4F1EA]/15 font-mono-tech text-[11px] tracking-[0.16em] text-[#9A968E] hover:text-[#F4F1EA] hover:border-[#D97742] transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={13} />
                    <span>{t.gallery.prev}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextProject}
                    aria-label={t.gallery.next}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F4F1EA]/15 font-mono-tech text-[11px] tracking-[0.16em] text-[#9A968E] hover:text-[#F4F1EA] hover:border-[#D97742] transition-colors cursor-pointer"
                  >
                    <span>{t.gallery.next}</span>
                    <ArrowRight size={13} />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {filteredProjects.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setGalleryIndex(idx)}
                      aria-label={p.title}
                      className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === galleryIndex
                          ? "w-8 bg-[#D97742]"
                          : "w-2 bg-[#F4F1EA]/20 hover:bg-[#F4F1EA]/45"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Optional Safe GitHub Archive */}
            <GitHubArchive lang={lang} />
          </div>
        </section>

        {/* ================================================================
            ACT III — EXPLODED 3D GLASS ARCHITECTURE LAYERS & CAPABILITIES
        ================================================================ */}
        <section
          id="capabilities"
          className="relative py-24 sm:py-32 border-t border-[#F4F1EA]/10"
        >
          <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column: Swiss Numbered Capabilities Accordion */}
              <div className="lg:col-span-6 space-y-8 reveal-up">
                <div>
                  <div className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#D97742]">
                    {t.capabilities.sectionIndex}
                  </div>
                  <h2 className="mt-2 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F4F1EA]">
                    {t.capabilities.sectionTitle}
                  </h2>
                  <p className="mt-2 text-xs font-mono-tech tracking-[0.12em] text-[#64615B]">
                    {t.capabilities.layerHint}
                  </p>
                </div>

                <div className="border-t border-[#F4F1EA]/14">
                  {CAPABILITIES.map((cap, idx) => {
                    const isActive = activeLayer === idx;
                    return (
                      <div
                        key={cap.id}
                        onMouseEnter={() => setActiveLayer(idx)}
                        onClick={() => setActiveLayer(idx)}
                        className={`border-b border-[#F4F1EA]/12 py-6 transition-colors cursor-pointer ${
                          isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#F4F1EA] flex items-baseline gap-3">
                            <span
                              className={`font-mono-tech text-xs ${
                                isActive ? "text-[#D97742]" : "text-[#64615B]"
                              }`}
                            >
                              {cap.index} /
                            </span>
                            <span>{cap.title[lang]}</span>
                          </h3>
                          <span className="hidden sm:inline font-mono-tech text-[10px] tracking-[0.16em] text-[#64615B]">
                            {cap.layerCode}
                          </span>
                        </div>

                        {isActive && (
                          <div className="mt-4 pl-8 sm:pl-9 space-y-4">
                            <p className="text-sm sm:text-[15px] text-[#9A968E] leading-relaxed">
                              {cap.description[lang]}
                            </p>
                            <p className="text-xs sm:text-sm text-[#9A968E]/80 leading-relaxed">
                              {cap.details[lang]}
                            </p>
                            <div className="font-mono-tech text-xs text-[#D97742] pt-1">
                              [ {cap.stack.join(" · ")} ]
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Live 3D Smoked-Obsidian Architecture Stack */}
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-2xl border border-[#F4F1EA]/8 bg-[#0A0A0D]/70 overflow-hidden">
                  <div className="absolute top-4 left-5 z-10 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#64615B]">
                    {CAPABILITIES[activeLayer].layerCode}
                  </div>
                  <ArchitectureLayersCanvas
                    activeIndex={activeLayer}
                    onSelectLayer={setActiveLayer}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            EDITORIAL ABOUT & MILESTONES
        ================================================================ */}
        <section
          id="about"
          className="relative py-24 sm:py-32 border-t border-[#F4F1EA]/10"
        >
          <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start reveal-up">
              <div className="lg:col-span-5 space-y-4">
                <div className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#D97742]">
                  {t.about.sectionIndex}
                </div>
                <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.15] text-[#F4F1EA]">
                  {t.about.headline}
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="text-base sm:text-lg text-[#F4F1EA]/85 leading-relaxed">
                  {t.about.p1}
                </p>
                <p className="text-sm sm:text-base text-[#9A968E] leading-relaxed">
                  {t.about.p2}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 mt-8 border-t border-[#F4F1EA]/12">
                  {t.about.stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="font-serif-editorial italic text-3xl sm:text-4xl text-[#F4F1EA]">
                        {stat.value}
                      </div>
                      <div className="mt-1 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#9A968E]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            ACT IV — GRAVITY RING & CONTACT FINALE
        ================================================================ */}
        <ContactSection lang={lang} onBackToTop={() => handleNavigate("hero")} />
      </main>

      {/* Editorial Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
