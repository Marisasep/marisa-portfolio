import { useEffect, useMemo, useState } from "react";
import { navigate, path, subscribe } from "../../router";
import WorksDetail from "./works_detail";
import MagicBento from "../MagicBento";
import GradientText from "../GradientText";
import { asset } from "@/lib/utils";
import type { Language } from "../../types/language";
import locales from "../../locals";

type Shot = { src: string; alt?: string };

type WorkItem = {
  id: "otop" | "luckydose" | "lifeexpo" | "charge24";
  title: string;
  subtitle?: string;
  status?: string;
  href?: string;
  imageSrc?: string | string[];
  logoBg?: string;
  logoFull?: boolean;
  autoSlide?: boolean;
  shots?: Shot[];
  phases?: {
    year: string;
    title?: string;
    description?: string;
    highlights?: string[];
  }[];
  description: string;
  highlights: string[];
  technologies: string[];
  details?: { title: string; items: string[] }[];
  links?: { href: string; label?: string }[];
};

type WorksProps = {
  language: Language;
};

const baseWorks: WorkItem[] = [
  {
    id: "otop",
    title: "OTOP Product Champion (OPC)",
    subtitle: "Web platform",
    href: "https://otop2567.com/login",
    imageSrc: "/images/projects/OTOP_Logo.png",
    logoBg: "#512B1B", // ตรงกับวงกลมใน OTOP_Logo.png พอดี — ไม่มีรอยต่อ
    autoSlide: true, // แถบ shots เลื่อนเองช้าๆ ตลอดเวลา
    phases: [
      // เฟสแรกเว้นเนื้อหาไว้ — ใช้ description/highlights/technologies ระดับ work
      { year: "2024", title: "Web platform" },
      {
        year: "2026",
        title: "Delivery application (Flutter)",
        description:
          "A cross-platform delivery application built with Flutter for Android, extending the OTOP platform into the field. It is offline-first: couriers update delivery status without a connection and the data syncs once back online. Drivers see exactly where each parcel must be delivered, dispatchers track where each parcel currently is, and proof of delivery can be attached to every drop-off.",
        highlights: [
          "Offline-first status updates that sync when reconnected",
          "Driver view: where each delivery must go",
          "Dispatcher view: where each parcel is right now",
          "Proof-of-delivery attachments per shipment",
        ],
      },
    ],
    shots: [
      { src: "/images/projects/opc1.jpg", alt: "O-TOP Champ screenshot 1" },
      { src: "/images/projects/opc3.jpg", alt: "O-TOP Champ screenshot 3" },
      { src: "/images/projects/opc2.jpg", alt: "O-TOP Champ screenshot 2" },
    ],
    description:
      "A production web platform built for a national-level event. In addition to frontend development, I supported real-world usage by providing on-site application training and live demonstrations on stage.",
    highlights: [
      "Developed frontend features for a live event platform",
      "Provided on-site training and live demos for real users",
      "Worked in high-pressure, real-world usage environments",
    ],
    technologies: [
      "Next.js (React + TypeScript)",
      "Tailwind CSS",
      "Axios",
      "Sentry",
      "NestJS (TypeScript)",
      "Fastify",
      "Swagger/OpenAPI",
      "PostgreSQL",
      "Prisma ORM",
      "Prisma Kysely generator",
      "REST APIs",
      "Gateway service",
      "account service",
      "item service",
      "form service",
      "shipping service",
      "talent service",
      "helper service",
      "pnpm workspaces",
      "Turborepo",
      "ESLint",
      "Prettier",
      "Vitest",
      "Docker",
    ],
    links: [
      {
        href: "https://www.amarintv.com/prnews/news/228895?fbclid=IwY2xjawOtKLVleHRuA2FlbQIxMQBzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEejSP3oMkMlEzEgvXLCNEiwgrQWshuS7FrGNo78RWtbGJmgdiwZXKtchzqtKs_aem_WZZvvQSp8PwwsvA_zPkB7A",
        label: "https://www.amarintv.com/",
      },
    ],
  },
  {
    id: "luckydose",
    title: "Luckydose Platform",
    subtitle: "Online platform",
    href: "https://www.luckydose.co/",
    imageSrc: "/images/projects/LuckyDose.jpg",
    logoBg: "#D52B2D",
    logoFull: true, // banner ครอบเต็มกล่องเฉพาะโปรเจคนี้
    shots: [
      {
        src: "/images/projects/Luckydose_desktop.svg",
        alt: "Luckydose desktop view",
      },
    ],
    description:
      "A production web platform where I worked beyond feature development by actively supporting customers, resolving reported issues, and implementing improvements based on real user feedback.",
    highlights: [
      "Developed and maintained production frontend features",
      "Acted as customer-facing support to investigate and fix bugs",
      "Implemented feature enhancements based on user needs",
    ],
    technologies: [
      "Next.js 15 (React 19)",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Ant Design",
      "FontAwesome/Phosphor",
      "TanStack React Query",
      "Zustand",
      "NextAuth",
      "iron-session",
      "i18next/react-i18next",
      "Sentry",
      "Chart.js",
      "Recharts",
      "framer-motion",
      "react-hook-form",
      "zod",
      "axios",
      "NestJS (Fastify)",
      "PostgreSQL",
      "Prisma",
      "Kysely",
      "Typesense",
      "Omise",
      "KPayment/Line Pay",
      "Firebase",
      "Turborepo",
      "pnpm workspaces",
    ],
  },
  {
    id: "lifeexpo",
    title: "Life Expo Website",
    subtitle: "Event website",
    href: "https://life-expo.synoralab.dev/journey",
    links: [{ href: "https://www.eventpop.me/e/108018/life-expo" }],
    imageSrc: "/images/projects/LifeExpo_logo2.png",
    logoFull: true, // banner ครอบเต็มกล่องเฉพาะโปรเจคนี้
    shots: [
      {
        src: "/images/projects/LifeExpo_Journey.svg",
        alt: "Life Expo journey page",
      },
      { src: "/images/projects/LifeExpo_ScanQR.svg", alt: "Life Expo scan QR" },
      {
        src: "/images/projects/LifeExpo_Sponsor.svg",
        alt: "Life Expo sponsor page",
      },
    ],
    description:
      "An event website where I designed and implemented the entire frontend structure and took a lead role in guiding a junior frontend developer throughout the project.",
    highlights: [
      "Designed frontend architecture from scratch",
      "Led frontend development and mentored a junior developer",
      "Reviewed work, assigned tasks, and ensured UI consistency",
    ],
    technologies: [
      "Vite",
      "React 19",
      "TypeScript",
      "TanStack Router",
      "TanStack Query",
      "Tailwind CSS",
      "Radix UI",
      "React Hook Form",
      "Zod",
      "Bun",
      "Hono",
      "JWT Authentication",
      "PostgreSQL",
      "Prisma ORM",
      "LINE LIFF",
      "LINE ID Token",
      "OpenAI API",
      "Turborepo",
      "pnpm",
      "ESLint",
      "Prettier",
      "Docker",
      "Docker Compose",
      "Nginx",
    ],
  },
  {
    id: "charge24",
    title: "24Charge Application",
    subtitle: "Mobile application",
    href: "https://app.24charge.com/",
    imageSrc: "/images/projects/24Charge_logo.svg",
    logoBg: "#02C73D",
    shots: [
      {
        src: "/images/projects/24Charge_power.png",
        alt: "24Charge station map",
      },
      {
        src: "/images/projects/24Charge_Maps.svg",
        alt: "24Charge station map",
      },
      {
        src: "/images/projects/24Charge_Stations_forRent.svg",
        alt: "24Charge stations for rent",
      },
      {
        src: "/images/projects/24Charge_Station_Details.svg",
        alt: "24Charge station details",
      },
    ],
    description:
      "A cross-platform mobile application and my first project using Flutter and Dart. I rapidly learned the technology from scratch and delivered production-ready features within a limited development timeframe.",
    highlights: [
      "First hands-on project with Flutter and Dart",
      "Learned new technology under tight time constraints",
      "Delivered real-world application features for production use",
    ],
    technologies: [
      "Flutter 3.4+",
      "Dart",
      "responsive_framework",
      "flutter_layout_grid",
      "flutter_svg",
      "easy_localization",
      "dio",
      "http",
      "fetch_client",
      "google_maps_flutter",
      "google_maps_cluster_manager_2",
      "geolocator",
      "mobile_scanner",
      "camera",
      "qr_flutter",
      "torch_light",
      "Firebase Auth",
      "google_sign_in",
      "sign_in_with_apple",
      "flutter_line_sdk",
      "Firebase Messaging",
      "flutter_local_notifications",
      "Firebase In-App Messaging",
      "Firebase Remote Config",
      "omise_flutter",
      "webview_flutter",
      "shared_preferences",
      "sqflite",
      "app_links",
      "permission_handler",
      "url_launcher",
      "image_picker",
      "share_plus",
      "path_provider",
      "package_info_plus",
      "REST API (/api/app/...)",
      "PaymentsService",
      "RentalService",
      "WebView 3DS callback",
    ],
  },
];

// /works/:id — URL จริง แชร์/ย้อนกลับได้ โดยไม่ต้องลง react-router
const useWorkRoute = () => {
  const read = () => path().match(/^\/works\/([\w-]+)/)?.[1] ?? null;
  const [workId, setWorkId] = useState<string | null>(read);

  useEffect(
    () =>
      subscribe(() => {
        setWorkId(read());
        window.scrollTo({ top: 0 });
      }),
    [],
  );

  return workId;
};

const Works = ({ language }: WorksProps) => {
  const workId = useWorkRoute();
  const t = locales[language]?.works ?? locales.en.works;

  const works = useMemo(() => {
    const items = t.items ?? {};
    return baseWorks.map((w) => {
      const loc = items[w.id] ?? {};
      return {
        ...w,
        title: loc.title ?? w.title,
        subtitle: loc.subtitle ?? w.subtitle,
        status: w.status ? (t.statusCurrent ?? w.status) : undefined,
        description: loc.description ?? w.description,
        highlights: loc.highlights ?? w.highlights,
        phases: loc.phases ?? w.phases,
        details: loc.details ?? w.details,
      };
    });
  }, [t.items, t.statusCurrent]);

  const bentoCards = works.map((w) => ({
    color: "#060010",
    label: w.subtitle ?? "Project",
    title: w.title,
    description: w.description,
    backgroundImage: asset(
      Array.isArray(w.imageSrc) ? w.imageSrc[0] : w.imageSrc ?? "",
    ),
  }));

  const selectedWork = workId ? works.find((w) => w.id === workId) : undefined;

  // /#/works/:id = หน้า case study เต็มจอ ไม่ใช่ modal
  if (selectedWork) {
    return (
      <WorksDetail
        work={selectedWork}
        highlightsTitle={t.highlightsTitle}
        backLabel={t.back}
        visitLabel={t.visit}
        techLabel={t.technologies}
      />
    );
  }

  return (
    <section className="min-h-svh bg-transparent pt-30 px-6 pb-20 text-text max-[900px]:pt-24 max-[900px]:px-4 max-[900px]:pb-16 max-[360px]:pt-22 max-[360px]:px-3 max-[360px]:pb-14">
      <div className="mx-auto grid w-full max-w-300 gap-6">
        <div className="mx-auto max-w-297.5 text-center">
          <GradientText
            colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
            animationSpeed={3}
            showBorder={false}
            className="mb-3 inline-flex items-center rounded-full border border-line bg-[color-mix(in_srgb,var(--surface)_90%,transparent)] px-3 py-2 text-xs tracking-[0.22em] text-text uppercase"
          >
            {t.eyebrow}
          </GradientText>
        </div>

        <div className="mx-auto flex w-full justify-center">
          <MagicBento
            cards={bentoCards}
            onCardClick={(_, index) => {
              navigate(`/works/${works[index].id}`);
            }}
            textAutoHide
            enableStars
            enableSpotlight
            enableBorderGlow
            enableTilt
            enableMagnetism
            clickEffect
            spotlightRadius={300}
            particleCount={12}
            glowColor="132, 0, 255"
          />
        </div>
      </div>
    </section>
  );
};

export default Works;
