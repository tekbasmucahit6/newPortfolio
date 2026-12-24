import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { COPY, Language, PROFILE } from "../data/portfolioData";

interface HeaderProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onNavigate: (id: string) => void;
}

export default function Header({ lang, onToggleLang, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ankaraTime, setAnkaraTime] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const formatTime = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat("tr-TR", {
          timeZone: "Europe/Istanbul",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        setAnkaraTime(formatter.format(now));
      } catch {
        setAnkaraTime("");
      }
    };
    formatTime();
    const id = window.setInterval(formatTime, 30000);
    return () => window.clearInterval(id);
  }, []);

  const t = COPY[lang].nav;

  const navLinks = [
    { id: "works", label: t.works },
    { id: "capabilities", label: t.capabilities },
    { id: "about", label: t.about },
    { id: "contact", label: t.contact },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        id="site-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#070709]/86 backdrop-blur-md border-b border-[#F4F1EA]/10"
            : "bg-gradient-to-b from-[#070709]/85 via-[#070709]/45 to-transparent border-b border-[#F4F1EA]/8"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick("hero")}
            className="group flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-[#D97742] transition-transform duration-300 group-hover:scale-125" />
            <span className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] text-[#F4F1EA]">
              {PROFILE.wordmark}
            </span>
          </button>

          {/* Center Architectural Coordinates */}
          <div className="hidden lg:flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-[#9A968E]">
            <span>39.93° N</span>
            <span className="text-[#64615B]">·</span>
            <span>ANKARA</span>
            {ankaraTime && (
              <>
                <span className="text-[#64615B]">·</span>
                <span className="tabular-nums text-[#F4F1EA]/80">{ankaraTime} TRT</span>
              </>
            )}
          </div>

          {/* Desktop Navigation + Language Toggle */}
          <div className="hidden md:flex items-center gap-7">
            <nav aria-label="Main navigation" className="flex items-center gap-6">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="text-[13px] text-[#9A968E] hover:text-[#F4F1EA] transition-colors duration-300 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <span className="w-px h-3.5 bg-[#F4F1EA]/15" aria-hidden="true" />

            <div
              className="flex items-center gap-1 font-mono-tech text-[11px] tracking-[0.14em]"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onToggleLang("tr")}
                className={`px-1.5 py-0.5 transition-colors cursor-pointer ${
                  lang === "tr" ? "text-[#F4F1EA]" : "text-[#64615B] hover:text-[#9A968E]"
                }`}
              >
                TR
              </button>
              <span className="text-[#64615B]">/</span>
              <button
                type="button"
                onClick={() => onToggleLang("en")}
                className={`px-1.5 py-0.5 transition-colors cursor-pointer ${
                  lang === "en" ? "text-[#F4F1EA]" : "text-[#64615B] hover:text-[#9A968E]"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleLang(lang === "tr" ? "en" : "tr")}
              className="font-mono-tech text-[11px] tracking-[0.15em] text-[#9A968E] border border-[#F4F1EA]/15 px-2 py-1 rounded cursor-pointer"
            >
              {lang === "tr" ? "EN" : "TR"}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="p-2 text-[#F4F1EA] cursor-pointer"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#070709]/98 backdrop-blur-xl flex flex-col justify-between px-6 pt-28 pb-10 md:hidden">
          <nav className="flex flex-col gap-6">
            {navLinks.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="flex items-baseline justify-between border-b border-[#F4F1EA]/10 pb-4 text-left cursor-pointer"
              >
                <span className="font-mono-tech text-xs text-[#D97742]">
                  0{idx + 1}
                </span>
                <span className="text-3xl font-light tracking-tight text-[#F4F1EA]">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="space-y-3 pt-6 border-t border-[#F4F1EA]/10 text-xs font-mono-tech text-[#9A968E]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="block text-[#F4F1EA] hover:text-[#D97742] transition-colors"
            >
              {PROFILE.email}
            </a>
            <div className="flex items-center justify-between">
              <span>{PROFILE.city}</span>
              <div className="flex gap-4">
                <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
                  GITHUB
                </a>
                <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
                  LINKEDIN
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
