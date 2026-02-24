import type { Page } from "../../types/page";
import ToggleButton_Dots from "../toggleButton/ToggleButton_Dots";
import "./Navbar.scss";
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
    <div className="navbar">
      <div className="wrapper">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{}}
        >
          Marisa.Dev
        </motion.span>

        <div className="navbar__lang" ref={langRef}>
          <button
            type="button"
            className="navbar__langTrigger"
            aria-haspopup="listbox"
            aria-expanded={langOpen}
            onClick={() => setLangOpen((prev) => !prev)}
          >
            <Globe size={20} aria-hidden="true" />
          </button>
          {langOpen && (
            <div className="navbar__langMenu" role="listbox" aria-label="Change language">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  className={`navbar__langOption ${lang.code === language ? "is-active" : ""}`}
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
          className="themeToggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
        </button>
        <div className="navbar__toggle">
          <ToggleButton_Dots isOpen={isMenuOpen} setOpen={handleToggle} />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
