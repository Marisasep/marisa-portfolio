import { motion, type Variants } from "framer-motion";
import GradientText from "../GradientText";
import { asset } from "@/lib/utils";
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

/* section พื้นฐาน — pt/pb แยกเป็น constant เพราะแต่ละ section ทับค่าไม่เหมือนกัน */
const SCREEN =
  "relative z-1 grid place-items-center snap-center snap-always px-6 min-h-[clamp(720px,92dvh,980px)] max-[960px]:px-4 max-[960px]:min-h-[clamp(680px,92dvh,940px)] max-[640px]:px-3.5 max-[640px]:min-h-auto max-[360px]:px-3";
const PT = "pt-30 max-[960px]:pt-26 max-[640px]:pt-24 max-[360px]:pt-20";
const PT_SKILLS = "pt-19 max-[960px]:pt-26 max-[640px]:pt-14 max-[360px]:pt-20";
const PB = "pb-20 max-[960px]:pb-16 max-[640px]:pb-14 max-[360px]:pb-13";
const PB_INTRO = "pb-14 max-[960px]:pb-16 max-[640px]:pb-9 max-[360px]:pb-13";
const PB_EDU = "pb-35 max-[960px]:pb-16 max-[640px]:pb-27.5 max-[360px]:pb-13";
const HEADER = "mx-auto grid max-w-297.5 justify-items-center gap-5 text-center";
const EYEBROW = "inline-flex text-xs tracking-[0.22em] text-text uppercase";
const BLOCK_TITLE = "mb-4 text-xs tracking-[0.18em] text-muted uppercase";

const About = ({ theme, language }: AboutProps) => {
  const profileImageSrc = asset("/images/projects/Frame 1.png");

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
    <section
      className="app-bg relative block overflow-x-hidden text-text"
      id="about"
      ref={aboutRef}
    >
      <div
        className="pointer-events-none absolute top-[10%] left-1/2 z-0 size-90 -translate-x-1/2 bg-[radial-gradient(circle,rgba(66,135,245,0.35),transparent_60%)] opacity-70 blur-[120px]"
        aria-hidden
      />

      {/* =======================
          SECTION 1 (Image)
         ======================= */}
      <section className="relative z-1 grid min-h-svh grid-rows-[1fr_auto] place-items-center overflow-hidden p-0">
        {/* ข้อความอยู่ใน flow เหนือรูป — ระยะห่างเท่ากันทุกจอ ไม่ทับรูป */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 z-1 grid w-[min(80vw,980px)] -translate-x-1/2 justify-items-center max-[640px]:w-[112vw]">
          <div
            className="pointer-events-none mb-3 grid justify-items-center gap-1.5 text-center"
            aria-hidden="true"
          >
            <div className="text-[clamp(28px,4.2vw,76px)] leading-[1.05] max-[640px]:text-[clamp(32px,7vw,56px)]">
              <span className="text-[clamp(20px,3vw,34px)] font-bold text-text max-[960px]:text-[clamp(24px,4.8vw,42px)] max-[640px]:text-[clamp(22px,6vw,36px)] max-[360px]:text-[clamp(20px,6.6vw,30px)]">
                {t.overlayIntro}
              </span>
              <span className="text-[clamp(48px,6vw,96px)] font-black text-[#673399] max-[960px]:text-[clamp(56px,9vw,110px)] max-[640px]:text-[clamp(54px,12vw,110px)] max-[360px]:text-[clamp(48px,13vw,96px)]">
                {" "}
                {displayName}
              </span>
            </div>
            <div className="text-[clamp(18px,2.8vw,56px)] leading-[1.1]">
              {t.overlayRole}
            </div>
          </div>
          <motion.div
            className="flex w-full justify-center"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <img
              src={profileImageSrc}
              alt="Profile"
              loading="lazy"
              className="block h-auto w-full max-h-[62vh] object-contain max-[640px]:max-h-[58vh] max-[640px]:max-w-[980px]"
            />
          </motion.div>
        </div>
      </section>

      {/* =======================
          SECTION 2 (Profile Text)
         ======================= */}
      <section className={`${SCREEN} ${PT} ${PB_INTRO}`}>
        <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-6">
          <div className={HEADER}>
            <motion.div
              className={EYEBROW}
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
              className="m-0 text-[clamp(24px,3.4vw,34px)] leading-[1.35]"
              initial={{ y: 16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              {t.headline}
            </motion.h2>

            <motion.p
              className="mx-auto my-0 max-w-[720px] text-base leading-[1.85] text-muted"
              initial={{ y: 16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: 0.12 }}
            >
              {t.lede}
            </motion.p>

            {/* ✅ เพิ่ม 1 บรรทัด impact เล็กๆ ให้ดู “ของจริง” */}
            <motion.p
              className="mx-auto my-0 max-w-[860px] text-sm leading-[1.7] text-[color-mix(in_srgb,var(--muted)_92%,#c3b8ff)]"
              initial={{ y: 14, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.45, delay: 0.18 }}
            >
              {t.impact}
            </motion.p>

            <motion.div
              className="mt-6 grid grid-cols-3 gap-6 border-t border-line pt-5 max-[960px]:grid-cols-2 max-[640px]:grid-cols-1 max-[640px]:gap-2.5"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              {quickFactsData.map((f) => (
                <motion.div key={f.label} variants={card}>
                  <div className="mb-1.5 text-[11px] tracking-[0.14em] text-muted uppercase">
                    {f.label}
                  </div>
                  <div className="text-[15px] font-semibold">{f.value}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* =======================
          SECTION 3 (Technical Skills)
         ======================= */}
      <section className={`${SCREEN} ${PT_SKILLS} ${PB}`}>
        <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-6">
          <motion.div
            className="mx-auto grid w-full max-w-[980px] gap-[18px]"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.div className="mb-1.5 grid gap-2.5 text-center" variants={card}>
              <motion.div className={HEADER}>
                <motion.div
                  className={EYEBROW}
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
                className="m-0 text-[clamp(22px,3.2vw,34px)] leading-[1.2] tracking-[0.02em]"
                initial={{ y: 16, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay: 0.05 }}
              >
                {t.toolkitHeading}
              </motion.h3>

              <motion.p
                className="mx-auto my-0 max-w-[760px] text-[15px] leading-[1.7] text-muted"
                initial={{ y: 16, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay: 0.12 }}
              >
                {t.toolkitDesc}
              </motion.p>
            </motion.div>

            <motion.div
              variants={card}
              className="relative h-21 w-full max-w-[980px] overflow-hidden [&_a:hover_svg]:opacity-100 [&_svg]:size-10.5 [&_svg]:text-text [&_svg]:opacity-90"
            >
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
      <section className={`${SCREEN} ${PT} ${PB_EDU}`}>
        <motion.div
          className="mx-auto grid w-full max-w-[880px] grid-cols-1 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div
            className="grid gap-7"
            variants={card}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <div className="grid gap-2">
              <GradientText
                colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                animationSpeed={3}
                showBorder={false}
                className="text-center text-[22px] font-black tracking-[-0.01em]"
              >
                {t.eduTitle}
              </GradientText>
              <p className="m-0 text-center text-sm leading-[1.6] text-muted">
                {t.eduHint}
              </p>
            </div>

            <div className="grid grid-cols-[1.3fr_0.7fr] gap-12 max-[960px]:grid-cols-1 max-[960px]:gap-7">
              {/* Education block */}
              <div>
                <div className={BLOCK_TITLE}>{t.eduBlockTitle}</div>
                <div className="text-[17px] leading-[1.4] font-extrabold tracking-[-0.01em] text-text">
                  {education.school}
                </div>
                <div className="mt-2 text-sm leading-[1.6] text-muted">
                  {education.degree}
                </div>
                <div className="mt-4 text-[13px] font-bold text-text">
                  {education.extra}
                </div>
              </div>

              {/* Languages block */}
              <div className="border-l border-line pl-8 max-[960px]:border-t max-[960px]:border-l-0 max-[960px]:pt-7 max-[960px]:pl-0">
                <div className={BLOCK_TITLE}>{t.langBlockTitle}</div>

                <div className="grid gap-3.5">
                  {languages.map((l) => (
                    <div key={l.name} className="flex items-baseline justify-between gap-2.5">
                      <span className="text-sm font-semibold text-text">
                        {l.name}
                      </span>
                      <span className="text-[13px] whitespace-nowrap text-muted">
                        {l.level}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 text-xs leading-[1.5] text-muted">
                  {t.langNote}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </section>
  );
};

export default About;
