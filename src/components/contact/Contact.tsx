import { useRef } from "react";
import "./contact.scss";
import { motion } from "framer-motion";
import GradientText from "../GradientText";
import {
  ArrowRight,
  EnvelopeSimple,
  FacebookLogo,
  GithubLogo,
  InstagramLogo,
} from "@phosphor-icons/react";
import { LiaLine } from "react-icons/lia";
import type { Language } from "../../types/language";
import locales from "../../locals";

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

type ContactProps = {
  language: Language;
};

const Contact = ({ language }: ContactProps) => {
  const ref = useRef<HTMLElement | null>(null);
  const t = locales[language]?.contact ?? locales.en.contact;

  return (
    <motion.section
      ref={ref}
      className="contact"
      variants={containerVariants}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="contact__inner">
        <motion.div className="contact__header" variants={itemVariants}>
          <GradientText
            colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
            animationSpeed={3}
            showBorder={false}
            className="contact__badge contact__badgeGradient"
          >
            {t.badge}
          </GradientText>
          <h2 className="contact__title">{t.title}</h2>
          <p className="contact__desc">{t.desc}</p>
        </motion.div>

        <div className="contact__sections">
          {/* Email */}
          <motion.div className="contact__section" variants={itemVariants}>
            <div className="contact__sectionTitle">{t.sections.email}</div>
            <div className="contact__cards">
              <a
                className="contact__card"
                href="mailto:marisa@khumsap@gamil.com"
              >
                <div className="contact__cardIcon" aria-hidden="true">
                  <EnvelopeSimple size={32} />
                </div>
                <div className="contact__cardBody">
                  <div className="contact__cardLabel">
                    {t.cards.emailLabel}
                  </div>
                  <div className="contact__cardValue">
                    {t.cards.emailValue}
                  </div>
                </div>
                <div className="contact__cardArrow" aria-hidden="true">
                  <ArrowRight size={18} />
                </div>
              </a>
            </div>
          </motion.div>

          {/* GitHub */}
          <motion.div className="contact__section" variants={itemVariants}>
            <div className="contact__sectionTitle">{t.sections.github}</div>
            <div className="contact__cards">
              <a
                className="contact__card"
                href="https://github.com/Marisasep"
                target="_blank"
                rel="noreferrer"
              >
                <div className="contact__cardIcon" aria-hidden="true">
                  <GithubLogo size={32} />
                </div>
                <div className="contact__cardBody">
                  <div className="contact__cardLabel">
                    {t.cards.githubLabel}
                  </div>
                  <div className="contact__cardValue">
                    {t.cards.githubValue}
                  </div>
                </div>
                <div className="contact__cardArrow" aria-hidden="true">
                  <ArrowRight size={18} />
                </div>
              </a>
            </div>
          </motion.div>

          {/* Social */}
          <motion.div className="contact__section" variants={itemVariants}>
            <div className="contact__sectionTitle">{t.sections.social}</div>
            <div className="contact__cards">
              {/* Instagram */}
              <a
                className="contact__card"
                href="https://www.instagram.com/callminename._/"
                target="_blank"
                rel="noreferrer"
              >
                <div className="contact__cardIcon" aria-hidden="true">
                  <InstagramLogo size={32} />
                </div>
                <div className="contact__cardBody">
                  <div className="contact__cardLabel">
                    {t.cards.instagramLabel}
                  </div>
                  <div className="contact__cardValue">
                    {t.cards.instagramValue}
                  </div>
                </div>
                <div className="contact__cardArrow" aria-hidden="true">
                  <ArrowRight size={18} />
                </div>
              </a>

              {/* Facebook */}
              <a
                className="contact__card"
                href="https://www.facebook.com/marisa.khumsap.3"
                target="_blank"
                rel="noreferrer"
              >
                <div className="contact__cardIcon" aria-hidden="true">
                  <FacebookLogo size={32} />
                </div>
                <div className="contact__cardBody">
                  <div className="contact__cardLabel">
                    {t.cards.facebookLabel}
                  </div>
                  <div className="contact__cardValue">
                    {t.cards.facebookValue}
                  </div>
                </div>
                <div className="contact__cardArrow" aria-hidden="true">
                  <ArrowRight size={18} />
                </div>
              </a>

              {/* LINE */}
              <a
                className="contact__card"
                href="https://line.me/ti/p/~0628436534"
                target="_blank"
                rel="noreferrer"
              >
                <div className="contact__cardIcon" aria-hidden="true">
                  <LiaLine size={32} />
                </div>
                <div className="contact__cardBody">
                  <div className="contact__cardLabel">{t.cards.lineLabel}</div>
                  <div className="contact__cardValue">{t.cards.lineValue}</div>
                </div>
                <div className="contact__cardArrow" aria-hidden="true">
                  <ArrowRight size={18} />
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
