import "./app.scss";
import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import Menu from "./components/menu/Menu";
import Works from "./components/works/Works";
import About from "./components/about/About";
import Contact from "./components/contact/Contact";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Page } from "./types/page";
import type { Language } from "./types/language";

const App = () => {
  const [page, setPage] = useState<Page>("home");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className={`app app--${page}`} data-theme={theme}>
      <Navbar
        page={page}
        setPage={setPage}
        theme={theme}
        toggleTheme={toggleTheme}
        language={language}
        setLanguage={setLanguage}
      />

      <AnimatePresence mode="wait">
        {page === "home" && (
          <motion.section
            className="page-section"
            key="home"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
          >
            <Hero language={language} />
          </motion.section>
        )}

        {page === "menu" && (
          <motion.section
            className="page-section"
            key="menu"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.5 }}
          >
            <Menu setPage={setPage} language={language} />
          </motion.section>
        )}

        {page === "works" && (
          <motion.section
            className="page-section"
            key="works"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.4 }}
          >
            <Works language={language} />
          </motion.section>
        )}

        {page === "about" && (
          <motion.section
            className="page-section"
            key="about"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -60 }}
            transition={{ duration: 0.4 }}
          >
            <About theme={theme} language={language} />
          </motion.section>
        )}

        {page === "contact" && (
          <motion.section
            className="page-section page-section--contact"
            key="contact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Contact language={language} />
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
