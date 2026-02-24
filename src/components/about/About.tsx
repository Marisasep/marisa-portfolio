import { motion, type Variants } from "framer-motion";
import "./about.scss";
import GradientText from "../GradientText";
import type { Language } from "../../types/language";
import locales from "../../locals";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiDart,
  SiFlutter,
  SiTailwindcss,
  SiGithub,
  SiFigma,
} from "react-icons/si";
import LogoLoop from "../LogoLoop";
import { useRef } from "react";

type AboutProps = {
  theme: "dark" | "light";

  language: Language;
};

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  {
    node: <SiTypescript />,
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
  },
  { node: <SiJavascript />, title: "JavaScript" },
  { node: <SiDart />, title: "Dart" },
  { node: <SiFlutter />, title: "Flutter" },
  { node: <SiTailwindcss />, title: "Tailwind CSS" },
  { node: <SiGithub />, title: "GitHub" },
  { node: <SiFigma />, title: "Figma" },
];

const education = {
  school: "Rajamangala University of Technology Thanyaburi",
  degree: "B.S. in Technical Education (Computer Engineering)",
  extra: "First Class Honors • GPA 3.70",
};

const languages = [
  { name: "Thai", level: "Native" },
  { name: "English", level: "B1" },
  { name: "Chinese", level: "Basic" },
];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const card: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const About = ({ theme, language }: AboutProps) => {
  const profileImageSrc = "/images/projects/Frame 1.png";

  const fadeColor = theme === "dark" ? "#0c0c1d" : "#ffffff";
  const t = locales[language]?.about ?? locales.en.about;
  const displayName =
    language === "zh-CN" || language === "zh-TW" ? "杨百零" : "Marisa";
  const aboutRef = useRef<HTMLDivElement>(null);

  const quickFactsData = [
    { label: t.quickFacts.locationLabel, value: t.quickFacts.locationValue },
    { label: t.quickFacts.roleLabel, value: t.quickFacts.roleValue },
    { label: t.quickFacts.focusLabel, value: t.quickFacts.focusValue },
  ];

  return (
    <section className="about" id="about" ref={aboutRef}>
      <div className="about__glow" aria-hidden />

      {/* =======================
          SECTION 1 (Image)
         ======================= */}
      <section className="about__section about__section--screen about__section--hero">
        <div className="about__profile">
          <div className="about__profileOverlay" aria-hidden="true">
            <div className="about__profileName">
              <span className="about__profileIntro">{t.overlayIntro}</span>
              <span className="about__profileHighlight"> {displayName}</span>
            </div>
            <div className="about__profileRole">{t.overlayRole}</div>
          </div>
          <motion.div
            className="about__profileInner"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <img src={profileImageSrc} alt="Profile" loading="lazy" />
          </motion.div>
        </div>
      </section>

      {/* =======================
          SECTION 2 (Profile Text)
         ======================= */}
      <section className="about__section about__section--screen about__section--intro">
        <div className="about__body">
          <div className="about__header">
            <motion.div
              className="about__eyebrow"
              initial={{ y: 10, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.4 }}
            >
              <GradientText
                colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                animationSpeed={3}
                showBorder={false}
              >
                {t.eyebrow}
              </GradientText>
            </motion.div>

            <motion.h2
              initial={{ y: 16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              {t.headline}
            </motion.h2>

            <motion.p
              className="about__lede"
              initial={{ y: 16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: 0.12 }}
            >
              {t.lede}
            </motion.p>

            {/* ✅ เพิ่ม 1 บรรทัด impact เล็กๆ ให้ดู “ของจริง” */}
            <motion.p
              className="about__impact"
              initial={{ y: 14, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.45, delay: 0.18 }}
            >
              {t.impact}
            </motion.p>

            <motion.div
              className="about__facts"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{
                root: aboutRef,
                once: true,
                amount: 0.2,
              }}
            >
              {quickFactsData.map((f) => (
                <motion.div
                  key={f.label}
                  className="about__fact"
                  variants={card}
                >
                  <div className="about__factLabel">{f.label}</div>
                  <div className="about__factValue">{f.value}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* =======================
          SECTION 3 (Technical Skills)
         ======================= */}
      <section className="about__section about__section--screen about__section--skills">
        <div className="about__body">
          <motion.div
            className="about__toolkit"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.div className="about__toolkitHeader" variants={card}>
              <motion.div className="about__header">
                <motion.div
                  className="about__eyebrow"
                  initial={{ y: 10, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.4 }}
                >
                  <GradientText
                    colors={[
                      "#40ffaa",
                      "#4079ff",
                      "#40ffaa",
                      "#4079ff",
                      "#40ffaa",
                    ]}
                    animationSpeed={3}
                    showBorder={false}
                  >
                    {t.toolkitLabel}
                  </GradientText>
                </motion.div>
              </motion.div>

              <motion.h3
                className="about__toolkitHeading"
                initial={{ y: 16, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay: 0.05 }}
              >
                {t.toolkitHeading}
              </motion.h3>

              <motion.p
                className="about__toolkitDesc"
                initial={{ y: 16, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay: 0.12 }}
              >
                {t.toolkitDesc}
              </motion.p>
            </motion.div>

            <motion.div variants={card} className="about__logoLoopWrap">
              <LogoLoop
                logos={techLogos}
                speed={60}
                direction="left"
                logoHeight={60}
                gap={60}
                hoverSpeed={70}
                scaleOnHover
                fadeOut
                fadeOutColor={fadeColor}
                ariaLabel="Technical skills"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =======================
          SECTION 4 (Education + Languages)
         ======================= */}
      <section className="about__section about__section--screen about__section--eduLang">
        <motion.div
          className="about__grid about__grid--single"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div
            className="about__card about__card--edu"
            variants={card}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <div className="about__eduHeader">
              <GradientText
                colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                animationSpeed={3}
                showBorder={false}
                className="about__eduTitleGradient"
              >
                {t.eduTitle}
              </GradientText>

              <p className="about__eduHint">{t.eduHint}</p>
            </div>

            <div className="about__eduLangGrid">
              {/* Education block */}
              <div className="about__eduBlock">
                <div className="about__blockTitle">{t.eduBlockTitle}</div>
                <div className="about__eduSchool">{education.school}</div>
                <div className="about__eduDegree">{education.degree}</div>
                <div className="about__eduMeta">{education.extra}</div>
              </div>

              {/* Languages block */}
              <div className="about__langBlock">
                <div className="about__blockTitle">{t.langBlockTitle}</div>

                <div className="about__langList">
                  {languages.map((l) => (
                    <div key={l.name} className="about__langRow">
                      <span className="about__langName">{l.name}</span>
                      <span className="about__langPill">{l.level}</span>
                    </div>
                  ))}
                </div>

                <div className="about__langNote">{t.langNote}</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </section>
  );
};

export default About;
