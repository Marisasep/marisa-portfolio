import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import GradientText from "../GradientText";
import "./works_detail.scss";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type WorkDetailProps = {
  work: {
    title: string;
    subtitle?: string;
    status?: string;
    href?: string;
    imageSrc?: string | string[];
    imageAlt?: string;
    mediaVariant?: "default" | "luckydose" | "lifeexpo";
    description: string;
    highlights: string[];
    technologies: string[];
    links?: { href: string; label?: string }[];
  };
  highlightsTitle?: string;
  onClose: () => void;
};

const WorksDetail = ({ work, onClose, highlightsTitle }: WorkDetailProps) => {
  const images = useMemo(() => {
    if (!work.imageSrc) return [];
    return Array.isArray(work.imageSrc) ? work.imageSrc : [work.imageSrc];
  }, [work.imageSrc]);

  const hasImage = images.length > 0;
  const [activeSlide, setActiveSlide] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState<boolean[]>([]);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    setActiveSlide(0);
    setLoadedSlides(images.map(() => false));
    setHeroLoaded(false);
  }, [work.imageSrc]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % images.length);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="worksDetail"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
      >
        <motion.div
          className="worksDetail__card"
          initial={{ scale: 0.98, y: 18, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.98, y: 18, opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Sticky top bar */}
          <div className="worksDetail__topbar">
            <button
              className="worksDetail__back"
              type="button"
              onClick={onClose}
              aria-label="Back"
            >
              <span aria-hidden="true">
                <CaretLeft size={24} />
              </span>
            </button>

            <div className="worksDetail__topbarRight">
              <button
                className="worksDetail__close"
                type="button"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          </div>

          {/* Header */}
          <header className="worksDetail__header">
            <div className="worksDetail__heading">
              <GradientText
                colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                animationSpeed={3}
                showBorder={false}
                className="worksDetail__titleGradient"
              >
                {work.title}
              </GradientText>

              {work.subtitle && (
                <p className="worksDetail__subtitle">{work.subtitle}</p>
              )}
            </div>
          </header>

          {/* Media / Slider */}
          {hasImage && (
            <section className="worksDetail__section worksDetail__section--media">
              {images.length > 1 ? (
                <div className="worksDetail__slider">
                  <div className="worksDetail__slides">
                    {images.map((src, idx) => (
                      <div
                        key={src}
                        className={`worksDetail__slide ${
                          idx === activeSlide ? "is-active" : ""
                        }`}
                        aria-hidden={idx !== activeSlide}
                      >
                        <div className="worksDetail__mediaWrap">
                          {!loadedSlides[idx] && (
                            <div
                              className="worksDetail__mediaLoader"
                              aria-hidden="true"
                            >
                              <div className="worksDetail__spinner" />
                            </div>
                          )}
                          <img
                            src={src}
                            alt={`${work.title} slide ${idx + 1}`}
                            loading="lazy"
                            onLoad={() =>
                              setLoadedSlides((prev) => {
                                const copy = [...prev];
                                copy[idx] = true;
                                return copy;
                              })
                            }
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="worksDetail__sliderControls">
                    <button
                      type="button"
                      className="worksDetail__sliderBtn"
                      onClick={handlePrev}
                      aria-label="Previous image"
                    >
                      <CaretLeft size={24} />
                    </button>
                    <div
                      className="worksDetail__dots"
                      role="tablist"
                      aria-label="Project images"
                    >
                      {images.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className={`worksDetail__dot ${
                            idx === activeSlide ? "is-active" : ""
                          }`}
                          onClick={() => setActiveSlide(idx)}
                          aria-label={`Go to image ${idx + 1}`}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      className="worksDetail__sliderBtn"
                      onClick={handleNext}
                      aria-label="Next image"
                    >
                      <CaretRight size={24} />
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className={`worksDetail__hero worksDetail__hero--${
                    work.mediaVariant ?? "default"
                  }`}
                >
                  <img
                    src={images[0]}
                    alt={work.imageAlt ?? work.title}
                    loading="lazy"
                    onLoad={() => setHeroLoaded(true)}
                  />
                  {!heroLoaded && (
                    <div
                      className="worksDetail__mediaLoader"
                      aria-hidden="true"
                    >
                      <div className="worksDetail__spinner" />
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Content */}
          <div className="worksDetail__content">
            <section className="worksDetail__section">
              <p className="worksDetail__description">{work.description}</p>
            </section>

            {work.highlights?.length > 0 && (
              <section className="worksDetail__section">
                <h3 className="worksDetail__sectionTitle">
                  {highlightsTitle ?? "Highlights"}
                </h3>
                <ul className="worksDetail__highlights">
                  {work.highlights.map((item) => (
                    <li key={item} className="worksDetail__highlightItem">
                      <span className="worksDetail__dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {work.technologies?.length > 0 && (
              <section className="worksDetail__section">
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
                  className="worksDetail__techHeadingGradient"
                >
                  Technologies
                </GradientText>

                <div className="worksDetail__techList">
                  {work.technologies.map((tech) => (
                    <span key={tech} className="worksDetail__techBadge">
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {(work.href || work.links?.length) && (
              <section className="worksDetail__section worksDetail__website">
                <h3 className="worksDetail__sectionTitle">Links</h3>
                <div className="worksDetail__linkList">
                  {work.href && (
                    <a
                      className="worksDetail__websiteLink"
                      href={work.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {work.href}
                    </a>
                  )}
                  {work.links?.map((link) => (
                    <a
                      key={link.href}
                      className="worksDetail__websiteLink"
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label ?? link.href}
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default WorksDetail;
