import { useRef, useState } from "react";
import { motion } from "framer-motion";
import GradientText from "../GradientText";
import {
  ArrowRight,
  ChatCircleText,
  FacebookLogo,
  GithubLogo,
  InstagramLogo,
  Phone,
} from "@phosphor-icons/react";
import type { Language } from "../../types/language";
import locales from "../../locals";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr/CaretRight";

const containerVariants = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      when: "beforeChildren",
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

// ไม่มี backend — ส่งผ่าน mailto: เปิดแอปเมลผู้ใช้ กรอกหัวข้อ/เนื้อหาให้เลย
const MAIL_TO = "marisa.khumsap@gmail.com";

const SECTION_TITLE =
  "mb-1 border-b border-line pb-3.5 text-[11px] font-bold tracking-[0.14em] text-muted uppercase";
const CARD =
  "group grid grid-cols-[32px_1fr_18px] items-center gap-3.5 border-b border-line px-1 py-3.5 text-text no-underline transition-[padding-left,color] duration-[180ms] last:border-b-0 hover:pl-2.5 max-[480px]:px-0.5 max-[480px]:py-3";
const INPUT =
  "w-full rounded-xl border border-line bg-transparent px-3 py-2.5 text-[15px] text-text placeholder:font-light placeholder:text-muted/55 transition-[border-color] duration-[180ms] focus:border-[color-mix(in_srgb,var(--text)_60%,#40ffaa)] focus:outline-none";
const LABEL =
  "mt-3 text-[11px] font-bold tracking-[0.12em] text-muted uppercase";
const FORM_DESC = "mt-0.5 mb-4.5 text-sm leading-[1.7] text-muted";

type ContactProps = {
  language: Language;
};

const Contact = ({ language }: ContactProps) => {
  const ref = useRef<HTMLElement | null>(null);
  const t = locales[language]?.contact ?? locales.en.contact;
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[Portfolio] ${form.name || "Message"}`;
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
    window.location.href = `mailto:${MAIL_TO}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const socials = [
    {
      icon: <GithubLogo size={26} />,
      label: t.cards.githubLabel,
      value: t.cards.githubValue,
      href: "https://github.com/Marisasep",
    },
    {
      icon: <InstagramLogo size={26} />,
      label: t.cards.instagramLabel,
      value: t.cards.instagramValue,
      href: "https://www.instagram.com/callminename._/",
    },
    {
      icon: <FacebookLogo size={26} />,
      label: t.cards.facebookLabel,
      value: t.cards.facebookValue,
      href: "https://www.facebook.com/marisa.khumsap.3",
    },
    {
      icon: <ChatCircleText size={26} />,
      label: t.cards.lineLabel,
      value: t.cards.lineValue,
      href: "https://line.me/ti/p/~0628436534",
    },
    {
      icon: <Phone size={26} />,
      label: t.cards.phoneLabel,
      value: t.cards.phoneValue,
      href: "tel:+66855499543",
    },
  ];

  return (
    <motion.section
      ref={ref}
      className="flex min-h-svh w-full items-start justify-center overflow-visible pt-[calc(var(--nav-top)+var(--nav-h)+var(--nav-mb)+clamp(8px,2vh,16px))] px-[clamp(12px,4vw,28px)] pb-[clamp(48px,10vh,140px)] max-[480px]:px-3"
      variants={containerVariants}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="mx-auto grid w-full max-w-300 gap-6 max-[480px]:gap-7">
        <motion.div
          className="mb-0 grid justify-items-center gap-3.5 text-center"
          variants={itemVariants}
        >
          <GradientText
            colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
            animationSpeed={3}
            showBorder={false}
            className="inline-flex items-center justify-self-center text-xs tracking-[0.22em] text-muted uppercase"
          >
            {t.badge}
          </GradientText>
          <h2 className="m-0 text-[clamp(26px,5vw,44px)] leading-[1.1] text-text">
            {t.title}
          </h2>
        </motion.div>

        {/* ซ้าย = ช่องทางโซเชียล / ขวา = ฟอร์มอีเมล */}
        <div className="mx-auto grid w-full max-w-240 grid-cols-2 items-start gap-[clamp(32px,5vw,72px)] max-[860px]:grid-cols-1 max-[860px]:gap-12 max-[480px]:gap-9">
          <motion.div
            className="grid content-start gap-1"
            variants={itemVariants}
          >
            <div className={SECTION_TITLE}>{t.sections.social}</div>
            <div className="grid">
              {socials.map((s) => (
                <a
                  key={s.label}
                  className={CARD}
                  href={s.href}
                  target={s.href.startsWith("tel:") ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  <div
                    className="grid size-8 place-items-center text-muted"
                    aria-hidden="true"
                  >
                    {s.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] text-muted">{s.label}</div>
                    <div className="mt-0.5 overflow-hidden text-ellipsis whitespace-nowrap text-[15px] text-text transition-colors group-hover:text-[color-mix(in_srgb,var(--text)_80%,#40ffaa)]">
                      {s.value}
                    </div>
                  </div>
                  <div className="text-muted opacity-70" aria-hidden="true">
                    <CaretRightIcon size={18} />
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="grid content-start gap-1"
            variants={itemVariants}
          >
            <div className={SECTION_TITLE}>{t.form.title}</div>
            <p className={FORM_DESC}>{t.form.desc}</p>

            <form className="grid gap-1.5" onSubmit={submit}>
              <label className={LABEL} htmlFor="c-name">
                {t.form.nameLabel}
              </label>
              <input
                id="c-name"
                className={INPUT}
                type="text"
                name="name"
                required
                placeholder={t.form.namePlaceholder}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <label className={LABEL} htmlFor="c-email">
                {t.form.emailLabel}
              </label>
              <input
                id="c-email"
                className={INPUT}
                type="email"
                name="email"
                required
                placeholder={t.form.emailPlaceholder}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />

              <label className={LABEL} htmlFor="c-msg">
                {t.form.messageLabel}
              </label>
              <textarea
                id="c-msg"
                className={`${INPUT} min-h-27.5 resize-y leading-[1.6]`}
                name="message"
                rows={5}
                required
                placeholder={t.form.messagePlaceholder}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />

              <button
                className="mt-5.5 inline-flex justify-self-start cursor-pointer items-center gap-2 rounded-full border border-line bg-transparent px-5.5 py-3 text-sm font-semibold text-text transition-[background,color,gap] duration-180 hover:gap-3 hover:bg-text hover:text-bg"
                type="submit"
              >
                {t.form.send}
                <ArrowRight size={16} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
