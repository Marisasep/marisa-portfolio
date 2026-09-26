import type { Page } from "../../types/page";
import ToggleButton_Dots from "../toggleButton/ToggleButton_Dots";
import { asset } from "@/lib/utils";
import { Sun, Moon, Globe } from "lucide-react";
import { motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

type NavbarProps = {
  page: Page;
  setPage: React.Dispatch<React.SetStateAction<Page>>;
  theme: "dark" | "light";
  toggleTheme: () => void;
  language: "th" | "en" | "zh-CN" | "zh-TW";
  setLanguage: React.Dispatch<
    React.SetStateAction<"th" | "en" | "zh-CN" | "zh-TW">
  >;
};

const languages = [
  { code: "th", label: "ไทย" },
  { code: "en", label: "English" },
  { code: "zh-CN", label: "简体中文" },
  { code: "zh-TW", label: "繁體中文" },
] as const;

const Navbar = ({
  page,
  setPage,
  theme,
  toggleTheme,
  language,
  setLanguage,
}: NavbarProps) => {
  const isMenuOpen = page === "menu";
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement | null>(null);

  const handleToggle = () => {
    setPage(isMenuOpen ? "home" : "menu");
  };

  const handleLanguageChange = (next: NavbarProps["language"]) => {
    setLanguage(next);
    setLangOpen(false);
  };

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div className="fixed top-(--nav-top) right-4 left-4 z-9999 w-[calc(100%-32px)] rounded-[18px] bg-[rgba(102,102,114,0.304)] px-3.5 py-3 backdrop-blur-[10px] max-[480px]:right-3 max-[480px]:left-3 max-[480px]:w-[calc(100%-24px)] max-[480px]:px-3 max-[480px]:py-2.5 max-[360px]:p-2">
      <div className="flex h-full min-w-0 items-center justify-between gap-3 max-[480px]:gap-2 max-[360px]:gap-1.5">
        <motion.span
          className="flex min-w-0 flex-1 items-center gap-[0.35em] overflow-hidden text-ellipsis whitespace-nowrap font-hand text-[clamp(18px,4vw,32px)] leading-[1.4] font-normal tracking-[0.01em] text-text max-[360px]:text-base"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{}}
        >
          <img
            className="h-[1.4em] w-[1.4em] flex-none rounded-full object-cover"
            src={asset("/images/Gemini_Generated_Image.jpeg")}
            alt=""
          />
          <p className="flex-none text-xl text-ellipsis whitespace-nowrap">
            {" "}
            Marisa
          </p>
        </motion.span>

        <div
          className="relative flex shrink-0 items-center gap-2 text-text"
          ref={langRef}
        >
          <button
            type="button"
            className="grid size-11.5 cursor-pointer place-items-center rounded-xl border border-line bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] p-2 text-text transition-[transform,border-color,background] duration-180 hover:-translate-y-px hover:border-[color-mix(in_srgb,var(--border)_140%,transparent)] focus-visible:outline-none max-[480px]:size-10 max-[360px]:size-9"
            aria-haspopup="listbox"
            aria-expanded={langOpen}
            onClick={() => setLangOpen((prev) => !prev)}
          >
            <Globe size={20} aria-hidden="true" />
          </button>
          {langOpen && (
            <div
              className="absolute top-[calc(100%+8px)] right-0 z-20 grid min-w-40 gap-1 rounded-xl border border-line bg-[color-mix(in_srgb,var(--surface)_96%,transparent)] p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.25)]"
              role="listbox"
              aria-label="Change language"
            >
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  className={`w-full cursor-pointer rounded-[10px] border-none bg-transparent px-2.5 py-2 text-left text-[13px] text-text transition-[background,color] duration-180 hover:bg-[color-mix(in_srgb,var(--text)_10%,transparent)] focus-visible:outline-none ${lang.code === language ? "bg-[color-mix(in_srgb,var(--text)_16%,transparent)]" : ""}`}
                  role="option"
                  aria-selected={lang.code === language}
                  onClick={() => handleLanguageChange(lang.code)}
                  type="button"
                >
                  {lang.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          className="grid size-11.5 shrink-0 cursor-pointer place-items-center rounded-xl border border-line bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] p-2 text-text transition-[transform,border-color,background] duration-180 hover:-translate-y-px hover:border-[color-mix(in_srgb,var(--border)_140%,transparent)] focus-visible:outline-none max-[480px]:size-10 max-[360px]:size-9"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
        </button>
        <div className="grid shrink-0 place-items-center">
          <ToggleButton_Dots isOpen={isMenuOpen} setOpen={handleToggle} />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
