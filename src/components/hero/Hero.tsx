import Aurora from "../reactBit/Aurora/Aurora";
import ShinyText from "../reactBit/ShinyText/ShinyText";
import "./hero.scss";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import type { Language } from "../../types/language";
import heroLocales from "../../locals";

type HeroProps = {
  language: Language;
};

const Hero = ({ language }: HeroProps) => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.getAttribute("data-theme") !== "light");
    const observer = new MutationObserver(() => {
      setIsDark(
        document.documentElement.getAttribute("data-theme") !== "light"
      );
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  const t = useMemo(
    () => heroLocales[language]?.hero ?? heroLocales.en.hero,
    [language]
  );

  return (
    <div className="hero">
      <Aurora
        colorStops={
          isDark
            ? ["#3A29FF", "#FF94B4", "#FF3232"]
            : ["#6fdcff", "#9c7bff", "#ff9bd3"]
        }
        blend={0.5}
        amplitude={1.0}
        speed={0.5}
      />

      <div className="wrapper">
        <motion.div
          className="textContainer"
          initial="initial"
          animate="animate"
        >
          <motion.h1>{t.line1}</motion.h1>
          <motion.h1>{t.line2}</motion.h1>
          <motion.h1>{t.line3}</motion.h1>
          <motion.p>{t.tagline}</motion.p>
          <div className="buttons">
            <motion.a
              href="/marisa_cv_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hero__resume-link"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <ShinyText
                text={t.resume}
                disabled={false}
                speed={3}
                className="custom-class"
              />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
