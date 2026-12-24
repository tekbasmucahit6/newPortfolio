import { FormEvent, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { COPY, Language, PROFILE } from "../data/portfolioData";
import GravityRingCanvas from "../three/GravityRingCanvas";

interface ContactSectionProps {
  lang: Language;
  onBackToTop: () => void;
}

export default function ContactSection({ lang, onBackToTop }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");
  const [copied, setCopied] = useState(false);

  const t = COPY[lang].contact;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid || trimmedMsg.length < 10) {
      setStatus("error");
      return;
    }

    const subject = encodeURIComponent(
      lang === "tr"
        ? `Portföy İletişim — ${trimmedName}`
        : `Portfolio Inquiry — ${trimmedName}`
    );
    const body = encodeURIComponent(
      `${trimmedName} (${trimmedEmail})\n\n${trimmedMsg}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    setName("");
    setEmail("");
    setMessage("");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#F4F1EA]/10 pt-24 sm:pt-32 pb-12"
    >
      {/* Act IV Three.js Gravity Orbital Ring */}
      <GravityRingCanvas />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Invitation */}
          <div className="lg:col-span-6 space-y-8 reveal-up">
            <div className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#D97742]">
              {t.sectionIndex}
            </div>

            <h2 className="text-4xl sm:text-6xl font-medium tracking-[-0.035em] leading-[1.04] text-[#F4F1EA]">
              {t.headline1}
              <br />
              <span className="font-serif-editorial italic font-normal text-[#F4F1EA]/95">
                {t.headline2}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#9A968E] max-w-lg leading-relaxed">
              {t.subtitle}
            </p>

            {/* Direct Channels & Copyable Email */}
            <div className="pt-4 space-y-4">
              <div className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-[#64615B]">
                {t.directLabel}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-lg sm:text-xl font-medium text-[#F4F1EA] hover:text-[#D97742] transition-colors"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.14em] uppercase px-3 py-1.5 rounded-full border border-[#F4F1EA]/16 text-[#9A968E] hover:text-[#F4F1EA] hover:border-[#D97742] transition-colors cursor-pointer"
                >
                  {copied ? <Check size={12} className="text-[#D97742]" /> : <Copy size={12} />}
                  <span>{copied ? t.copied : t.copyEmail}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3 font-mono-tech text-xs tracking-[0.16em] uppercase text-[#9A968E]">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#F4F1EA] transition-colors"
                >
                  GitHub <ArrowUpRight size={13} className="text-[#D97742]" />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#F4F1EA] transition-colors"
                >
                  LinkedIn <ArrowUpRight size={13} className="text-[#D97742]" />
                </a>
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#F4F1EA] transition-colors"
                >
                  Instagram <ArrowUpRight size={13} className="text-[#D97742]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-6 reveal-up">
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-9 rounded-2xl bg-[#101014]/88 backdrop-blur-xl border border-[#F4F1EA]/12 space-y-6"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#9A968E] mb-2"
                >
                  {t.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder={t.namePlaceholder}
                  className="w-full px-4 py-3 rounded-lg bg-[#070709] border border-[#F4F1EA]/14 text-sm text-[#F4F1EA] placeholder:text-[#64615B] focus:outline-none focus:border-[#D97742] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#9A968E] mb-2"
                >
                  {t.emailLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder={t.emailPlaceholder}
                  className="w-full px-4 py-3 rounded-lg bg-[#070709] border border-[#F4F1EA]/14 text-sm text-[#F4F1EA] placeholder:text-[#64615B] focus:outline-none focus:border-[#D97742] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#9A968E] mb-2"
                >
                  {t.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder={t.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-lg bg-[#070709] border border-[#F4F1EA]/14 text-sm text-[#F4F1EA] placeholder:text-[#64615B] resize-none focus:outline-none focus:border-[#D97742] transition-colors"
                />
              </div>

              {status === "error" && (
                <p className="text-xs text-[#E58A52] font-mono-tech">
                  {t.validationError}
                </p>
              )}

              {status === "sent" && (
                <div className="p-4 rounded-xl bg-[#D97742]/12 border border-[#D97742]/35 text-xs text-[#F4F1EA] space-y-1">
                  <div className="font-medium text-[#E5955C]">{t.sentTitle}</div>
                  <p className="text-[#9A968E]">{t.sentBody}</p>
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#F4F1EA] text-[#070709] text-sm font-medium hover:bg-[#D97742] hover:text-[#F4F1EA] transition-colors duration-300 cursor-pointer"
              >
                <span>{t.submit}</span>
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>

        {/* Minimal Architectural Colophon Footer */}
        <footer className="mt-24 pt-7 border-t border-[#F4F1EA]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#64615B]">
          <div>
            © {new Date().getFullYear()} {PROFILE.wordmark} · {PROFILE.domain}
          </div>
          <div className="flex items-center gap-6">
            <span>{PROFILE.coordinates}</span>
            <button
              type="button"
              onClick={onBackToTop}
              className="inline-flex items-center gap-1.5 text-[#9A968E] hover:text-[#F4F1EA] transition-colors cursor-pointer"
            >
              <span>{t.backToTop}</span>
              <ArrowUp size={13} className="text-[#D97742]" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
