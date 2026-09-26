/* ของกลางสำหรับหน้า detail ทุกโปรเจค — layout จริงอยู่ในไฟล์ <project>_detail.tsx */
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactElement,
  type ReactNode,
} from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import GradientText from "../GradientText";
import { asset } from "@/lib/utils";
import { navigate } from "../../router";
import { motion } from "framer-motion";
import OtopDetail from "./otop_detail";
import LuckyDoseDetail from "./luckydose_detail";
import LifeExpoDetail from "./lifeexpo_detail";
import Charge24Detail from "./charge24_detail";

export type Shot = { src: string; alt?: string };

/* เฟสของโครงการตามปี — เฟสที่ไม่ระบุเนื้อหาจะใช้เนื้อหาระดับ work (เฟสแรก) */
export type Phase = {
  year: string;
  title?: string;
  description?: string;
  highlights?: string[];
};

export type Work = {
  id?: string;
  title: string;
  subtitle?: string;
  status?: string;
  href?: string;
  imageSrc?: string | string[];
  logoBg?: string; // สีพื้นหลังกล่องโลโก้ — ต่างกันตามแบรนด์แต่ละโปรเจค
  logoFull?: boolean; // true = รูปครอบเต็มกล่อง (object-cover) ไม่เว้นขอบ
  autoSlide?: boolean; // true = แถบ shots เลื่อนเองช้าๆ ขณะผู้ใช้ scroll หน้า
  shots?: Shot[];
  phases?: Phase[];
  description: string;
  highlights: string[];
  technologies: string[];
  links?: { href: string; label?: string }[];
};

export type WorkDetailProps = {
  work: Work;
  highlightsTitle?: string;
  backLabel?: string;
  visitLabel?: string;
  techLabel?: string;
};

/* ป้าย UI ที่แปลแล้ว — ส่งผ่าน context กัน drill props ผ่านไฟล์ layout ทั้ง 4 */
const LabelsContext = createContext<{ visit?: string; technologies?: string }>(
  {},
);

const useLabels = () => useContext(LabelsContext);

/* หัวข้อ section — เส้นคั่น + ตัวเลข */
export const Heading = ({ n, children }: { n?: string; children: string }) => (
  <div className="mb-4 flex items-baseline gap-2.5 border-b border-line pb-2.5">
    {n && (
      <span className="text-[11px] font-bold text-muted tabular-nums">{n}</span>
    )}
    <h3 className="m-0 text-xs font-bold tracking-[0.18em] text-text uppercase">
      {children}
    </h3>
  </div>
);

/* โลโก้ = รูปแรกของ imageSrc แยกจาก shots ที่เป็นรูปหน้าจอ
   path ในโค้ดเป็น "/images/..." ตรงๆ — ต้องเติม base ก่อน render (GitHub Pages subpath) */
export const logoOf = (work: Work) => {
  const raw = Array.isArray(work.imageSrc) ? work.imageSrc[0] : work.imageSrc;
  return raw ? asset(raw) : undefined;
};

export const shotsOf = (work: Work): Shot[] =>
  (work.shots ??
    (work.imageSrc
      ? (Array.isArray(work.imageSrc) ? work.imageSrc : [work.imageSrc]).map(
          (src) => ({ src }),
        )
      : [])
  ).map((s) => ({ ...s, src: asset(s.src) }));

/* เปลือกหน้า: breadcrumb + คอลัมน์กลาง — เนื้อหาข้างในเป็นของแต่ละโปรเจค */
export const DetailShell = ({
  work,
  backLabel,
  children,
}: {
  work: Work;
  backLabel?: string;
  children: ReactNode;
}) => {
  const labels = useLabels();
  return (
  <motion.div
    className="min-h-svh pt-[calc(var(--nav-top)+var(--nav-h)+var(--nav-mb)+8px)] px-6 pb-25 text-text max-[640px]:px-4 max-[640px]:pb-18"
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
  >
    <div className="mx-auto mb-6 flex max-w-240 flex-wrap items-center justify-between gap-3">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink
              href="/works"
              onClick={(e) => {
                e.preventDefault();
                navigate("/works");
              }}
            >
              {backLabel ?? "All projects"}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="max-w-[60vw] truncate font-medium">
              {work.title}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center gap-4 text-sm">
        {work.status && <span className="text-(--muted)">{work.status}</span>}
        {work.href && (
          <a
            href={work.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-medium text-(--text) hover:underline"
          >
            {labels.visit ?? "Visit"}
            <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </div>

    {/* grid-cols-1 จำเป็น: คอลัมน์ implicit = auto ถูกยืดตาม max-content ของแถวรูปเลื่อนจนล้น max-w */}
    <div className="mx-auto grid max-w-240 grid-cols-1 gap-6 max-[640px]:gap-7 max-[640px]:pt-4">
      {children}
    </div>
  </motion.div>
  );
};

export const Title = ({ work }: { work: Work }) => (
  <header className="grid gap-2.5">
    <GradientText
      colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
      animationSpeed={3}
      showBorder={false}
      className="m-0 text-[clamp(32px,5vw,52px)] leading-[1.08] font-extrabold tracking-[-0.02em]"
    >
      {work.title}
    </GradientText>
  </header>
);

export const Description = ({ work }: { work: Work }) => (
  <p className="m-0 w-full text-[15px] leading-[1.8] whitespace-pre-line text-muted">
    {work.description}
  </p>
);

export const Highlights = ({
  work,
  highlightsTitle,
}: {
  work: Work;
  highlightsTitle?: string;
}) =>
  work.highlights?.length ? (
    <ul
      className="m-0 grid list-none gap-2.5 border-t border-line pt-4 p-0"
      aria-label={highlightsTitle}
    >
      {work.highlights.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 text-sm leading-[1.6]"
        >
          <span
            className="mt-1.75 size-1.5 flex-none rounded-full bg-[linear-gradient(135deg,#40ffaa,#4079ff)]"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  ) : null;

/* ไทม์ไลน์รายปี — โปรเจคที่พัฒนายาวหลายเฟส; เฟสที่เว้นช่องว่างใช้เนื้อหาระดับ work */
export const Phases = ({ work }: { work: Work }) =>
  work.phases?.length ? (
    <ol className="m-0 grid gap-7 border-l border-line pl-6 p-0">
      {work.phases.map((p) => {
        const desc = p.description ?? work.description;
        const hs = p.highlights ?? work.highlights;
        return (
          <li key={p.year} className="relative grid gap-3">
            <span
              className="absolute top-1 -left-7.25 size-2.5 rounded-full bg-[linear-gradient(135deg,#40ffaa,#4079ff)]"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-xs font-bold text-text tabular-nums">
                {p.year}
              </span>
              {p.title && (
                <span className="text-sm font-semibold text-text">
                  {p.title}
                </span>
              )}
            </div>
            <p className="m-0 w-full text-[15px] leading-[1.8] whitespace-pre-line text-muted">
              {desc}
            </p>
            {hs?.length ? (
              <ul className="m-0 grid list-none gap-2.5 p-0">
                {hs.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm leading-[1.6]"
                  >
                    <span
                      className="mt-1.75 size-1.5 flex-none rounded-full bg-[linear-gradient(135deg,#40ffaa,#4079ff)]"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ol>
  ) : null;

/* shots ที่ส่งมาทับค่า default — layout ที่แยกบางรูปไปวางที่อื่น (เช่น luckydose) */
export const Screenshots = ({ work, shots }: { work: Work; shots?: Shot[] }) => {
  shots ??= shotsOf(work);
  const trackRef = useRef<HTMLDivElement | null>(null);

  // เลื่อนซ้าย→ขวาเองช้าๆ ตลอดเวลา; สุดทางวนกลับต้น
  useEffect(() => {
    if (!work.autoSlide) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const el = trackRef.current;
      if (el) {
        el.scrollLeft += ((now - last) / 1000) * 40; // 40px/วินาที
        if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 1) {
          el.scrollLeft = 0;
        }
      }
      last = now;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [work.autoSlide]);

  if (!shots.length) return null;
  return (
    <section className="min-w-0">
      <div
        ref={trackRef}
        // snap จะดึง scrollLeft กลับจุด snap — ปิดเมื่อเลื่อนเองอัตโนมัติ
        className={`no-scrollbar -mx-1 flex gap-4 overflow-x-auto px-1 pb-3 ${work.autoSlide ? "" : "snap-x snap-mandatory"}`}
      >
        {shots.map((s) => (
          <figure
            key={s.src}
            className="m-0 flex-none snap-start overflow-hidden rounded-xl border border-line bg-surface p-3"
          >
            <img
              src={s.src}
              alt={s.alt ?? work.title}
              loading="lazy"
              className="block h-auto max-h-52 w-auto max-w-[min(80vw,600px)] object-contain max-[640px]:max-h-40"
            />
          </figure>
        ))}
      </div>
    </section>
  );
};

export const Technologies = ({ work }: { work: Work }) => {
  const labels = useLabels();
  return work.technologies?.length ? (
    <section>
      <Heading>{labels.technologies ?? "Technologies"}</Heading>
      <div className="flex flex-wrap justify-center gap-2">
        {work.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted"
          >
            {tech}
          </span>
        ))}
      </div>
    </section>
  ) : null;
};

export const Links = ({ work }: { work: Work }) =>
  work.links?.length ? (
    <section>
      <div className="flex flex-wrap justify-center gap-2">
        {work.links.map((link) => (
          <a
            key={link.href}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-text no-underline transition-colors duration-180 hover:border-[color-mix(in_srgb,var(--border)_140%,transparent)]"
            href={link.href}
            target="_blank"
            rel="noreferrer"
          >
            <span className="max-w-[min(80vw,26rem)] truncate">
              {link.label ?? link.href}
            </span>
            <span aria-hidden="true">
              <ArrowUpRight size={14} />
            </span>
          </a>
        ))}
      </div>
    </section>
  ) : null;

/* กล่องโลโก้เต็มความกว้างคอลัมน์ */
export const LogoBlock = ({ work }: { work: Work }) => {
  const logo = logoOf(work);
  if (!logo) return null;
  return (
    <section>
      {/* banner — สูงคงที่ โลโก้อยู่กลางครบรูป สีพื้นหลังมาจาก work.logoBg */}
      <div
        className={`flex h-[clamp(180px,32vw,320px)] w-full items-center justify-center overflow-hidden rounded-2xl bg-surface max-[640px]:h-40 ${work.logoFull ? "" : "p-5"}`}
        style={work.logoBg ? { backgroundColor: work.logoBg } : undefined}
      >
        <img
          src={logo}
          alt={`${work.title} logo`}
          className={
            work.logoFull
              ? "h-full w-full object-cover"
              : "max-h-full w-auto max-w-full object-contain"
          }
        />
      </div>
    </section>
  );
};

const byId: Record<string, (p: WorkDetailProps) => ReactElement> = {
  otop: OtopDetail,
  luckydose: LuckyDoseDetail,
  lifeexpo: LifeExpoDetail,
  charge24: Charge24Detail,
};

// แต่ละโปรเจคมี layout ของตัวเอง — เลือกจาก id; ป้ายแปลแล้วส่งผ่าน context
const WorksDetail = (props: WorkDetailProps) => {
  const Detail = (props.work.id && byId[props.work.id]) || OtopDetail;
  return (
    <LabelsContext.Provider
      value={{ visit: props.visitLabel, technologies: props.techLabel }}
    >
      <Detail {...props} />
    </LabelsContext.Provider>
  );
};

export default WorksDetail;
