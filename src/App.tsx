import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import Menu from "./components/menu/Menu";
import Works from "./components/works/Works";
import About from "./components/about/About";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navigate, path, subscribe } from "./router";
import type { Page } from "./types/page";
import type { Language } from "./types/language";

// URL = ตัวจริง: /about, /works, /works/:id — ไม่มี #
const PAGES: Page[] = ["home", "menu", "works", "about", "contact"];

const pageFromPath = (p: string): Page => {
  const seg = p.replace(/^\//, "").split("/")[0];
  // "projects" เป็นชื่อเก่าของ works — กันลิงก์เดิมพัง
  if (seg === "projects") return "works";
  return PAGES.includes(seg as Page) ? (seg as Page) : "home";
};

const pathFor = (page: Page) => (page === "home" ? "/" : `/${page}`);

const App = () => {
  const [page, setPage] = useState<Page>(() => pageFromPath(path()));
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [language, setLanguage] = useState<Language>("en");

  // URL -> page (กด back/forward, เปิดลิงก์ที่แชร์มา, navigate จากหน้าลูก)
  useEffect(
    () => subscribe(() => setPage(pageFromPath(path()))),
    []
  );

  // page -> URL: เปลี่ยนหน้าแล้ว URL ต้องเปลี่ยนตาม
  useEffect(() => {
    // /works/:id อยู่ใต้ page "works" — อย่าไปทับ path ของงาน
    if (page === "works" && path().startsWith("/works")) return;
    navigate(pathFor(page));
  }, [page]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // contact/about scroll ยาว — ปิด snap; หน้าอื่น snap ทีละจอ
  const snap =
    page === "contact" || page === "about" ? "" : "snap-y snap-mandatory";

  // contact ยาวได้ + snap ต้นจอ (กันเด้งกลางจอ); หน้าอื่นเต็มจอ
  const section =
    page === "contact"
      ? "snap-start"
      : "min-h-svh snap-center";

  return (
    <div className={`app-bg text-text ${snap}`} data-theme={theme}>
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
            className={section}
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
            className={section}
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
            className={section}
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
            className={section}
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
            className={section}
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

      {/* home/menu เต็มจอแบบ snap — ใส่ footer จะไปแทรกกลาง scroll จึงโชว์เฉพาะหน้ายาว */}
      {page !== "home" && page !== "menu" && (
        <Footer page={page} language={language} />
      )}
    </div>
  );
};

export default App;
