import "./Works.scss";
import { useMemo, useState } from "react";
import WorksDetail from "./works_detail";
import MagicBento from "../MagicBento";
import GradientText from "../GradientText";
import type { Language } from "../../types/language";
import locales from "../../locals";

type MediaVariant = "default" | "luckydose" | "lifeexpo";

type WorkItem = {
  id: "otop" | "luckydose" | "lifeexpo" | "charge24";
  title: string;
  subtitle?: string;
  status?: string;
  href?: string;
  imageSrc?: string | string[];
  imageAlt?: string;
  mediaVariant?: MediaVariant;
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
    title: "O-TOP Champ 2024 Platform",
    subtitle: "Web platform",
    href: "https://otop2567.com/login",
    imageSrc: [
      "/images/projects/OTOP_Logo.png",
      "/images/projects/opc1.jpg",
      "/images/projects/opc3.jpg",
      "/images/projects/opc2.jpg",
    ],
    imageAlt: "O-TOP Champ 2024 home",
    mediaVariant: "default",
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
    status: "Current project",
    href: "https://www.luckydose.co/",
    imageSrc: "/images/projects/LuckyDose.jpg",
    imageAlt: "Luckydose logo",
    mediaVariant: "luckydose",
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
    links: [
      { href: "https://www.eventpop.me/e/108018/life-expo" },
    ],
    imageSrc: "/images/projects/LifeExpo_logo.png",
    imageAlt: "Life Expo logo",
    mediaVariant: "lifeexpo",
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
    status: "Current project",
    imageSrc: "/images/projects/24Charge_logo.svg",
    imageAlt: "24Charge app logo",
    mediaVariant: "default",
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

const Works = ({ language }: WorksProps) => {
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const t = locales[language]?.works ?? locales.en.works;

  const works = useMemo(() => {
    const items = t.items ?? {};
    return baseWorks.map((w) => {
      const loc = items[w.id] ?? {};
      return {
        ...w,
        title: loc.title ?? w.title,
        subtitle: loc.subtitle ?? w.subtitle,
        description: loc.description ?? w.description,
        highlights: loc.highlights ?? w.highlights,
        details: loc.details ?? w.details,
      };
    });
  }, [t.items]);

  const bentoCards = works.map((w) => ({
    color: "#060010",
    label: w.subtitle ?? "Project",
    title: w.title,
    description: w.description,
    backgroundImage: Array.isArray(w.imageSrc) ? w.imageSrc[0] : w.imageSrc,
  }));

  return (
    <section className="works">
      <div className="works__inner">
        <div className="works__header">
          <GradientText
            colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
            animationSpeed={3}
            showBorder={false}
            className="works__eyebrow works__eyebrowGradient"
          >
            {t.eyebrow}
          </GradientText>
          <h1>{t.heading}</h1>
          <p className="works__lede">{t.lede}</p>
        </div>

        <div className="works__bento">
          <MagicBento
            cards={bentoCards}
            onCardClick={(_, index) => setSelectedWork(works[index])}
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

      {selectedWork && (
        <WorksDetail
          work={selectedWork}
          highlightsTitle={t.highlightsTitle}
          onClose={() => setSelectedWork(null)}
        />
      )}
    </section>
  );
};

export default Works;
