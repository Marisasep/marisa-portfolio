import {
  GithubLogo,
  InstagramLogo,
  FacebookLogo,
  ChatCircleText,
  EnvelopeSimple,
} from "@phosphor-icons/react";
import { navigate } from "../../router";
import locales from "../../locals";
import type { Page } from "../../types/page";
import type { Language } from "../../types/language";

const SOCIALS = [
  { icon: GithubLogo, href: "https://github.com/Marisasep", label: "GitHub" },
  {
    icon: InstagramLogo,
    href: "https://www.instagram.com/callminename._/",
    label: "Instagram",
  },
  {
    icon: FacebookLogo,
    href: "https://www.facebook.com/marisa.khumsap.3",
    label: "Facebook",
  },
  { icon: ChatCircleText, href: "https://line.me/ti/p/~0628436534", label: "LINE" },
  { icon: EnvelopeSimple, href: "mailto:marisa.khumsap@gmail.com", label: "Email" },
];

// ใช้เมนู locale เดิม (projects = works) — ไม่ต้องเพิ่มสายแปลใหม่
const navOf = (m: LocalePack["menu"]) => [
  { page: "home" as Page, label: m.home },
  { page: "works" as Page, label: m.projects },
  { page: "about" as Page, label: m.about },
  { page: "contact" as Page, label: m.contact },
];

type LocalePack = (typeof locales)["en"];

const Footer = ({ page, language }: { page: Page; language: Language }) => {
  const nav = navOf(locales[language]?.menu ?? locales.en.menu);
  return (
  <footer className="rounded-t-[18px] bg-[rgba(102,102,114,0.304)] px-6 py-10 text-text backdrop-blur-[10px] max-[640px]:px-4 max-[640px]:py-8">
    <div className="mx-auto grid max-w-240 gap-8 max-[640px]:gap-6">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="grid gap-1.5">
          <span className="font-hand text-2xl text-text">Marisa</span>
          <span className="text-sm text-muted">Frontend Developer</span>
        </div>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {nav.map((n) => (
            <button
              key={n.page}
              type="button"
              onClick={() => navigate(n.page === "home" ? "/" : `/${n.page}`)}
              className={`cursor-pointer border-none bg-transparent p-0 text-sm transition-colors duration-180 hover:text-text ${
                page === n.page
                  ? "font-semibold text-text"
                  : "font-normal text-muted"
              }`}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={s.label}
              className="grid size-9.5 place-items-center rounded-xl border border-line bg-surface text-muted transition-[transform,color,border-color] duration-180 hover:-translate-y-px hover:text-text"
            >
              <s.icon size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-line pt-5 text-xs text-muted">
        <span>© {new Date().getFullYear()} Marisa Khumsap</span>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
