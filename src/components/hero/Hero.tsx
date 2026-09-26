import Aurora from "../reactBit/Aurora/Aurora";
import ShinyText from "../reactBit/ShinyText/ShinyText";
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
    <div className="relative min-h-dvh overflow-x-hidden bg-transparent">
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

      <div className="relative z-1 m-7 flex min-h-dvh items-center pt-33 max-[768px]:m-4 max-[768px]:pt-26 max-[360px]:m-3 max-[360px]:pt-24">
        <motion.div
          className="relative z-2 flex w-1/2 min-w-0 flex-col justify-center gap-10 max-[768px]:w-full max-[768px]:gap-4.5 max-[360px]:gap-3.5"
          initial="initial"
          animate="animate"
        >
          <motion.h1 className="text-[40px] text-text max-[768px]:text-[clamp(22px,6vw,34px)] max-[768px]:leading-[1.15]">{t.line1}</motion.h1>
          <motion.h1 className="text-[40px] text-text max-[768px]:text-[clamp(22px,6vw,34px)] max-[768px]:leading-[1.15]">{t.line2}</motion.h1>
          <motion.h1 className="text-[40px] text-text max-[768px]:text-[clamp(22px,6vw,34px)] max-[768px]:leading-[1.15]">{t.line3}</motion.h1>
          <motion.p className="text-xl tracking-[10px] text-muted max-[768px]:text-sm max-[768px]:tracking-[3px] max-[360px]:tracking-[2px]">{t.tagline}</motion.p>
          <div className="flex flex-wrap gap-3">
            <motion.a
              href="/marisa_cv_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-text bg-[color-mix(in_srgb,var(--bg)_80%,transparent)] px-4 py-3 text-text no-underline"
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
