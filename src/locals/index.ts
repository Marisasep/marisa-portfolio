import type { Language } from "../types/language";

type LocalePack = {
  hero: {
    line1: string;
    line2: string;
    line3: string;
    tagline: string;
    resume: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    lede: string;
    impact: string;
    overlayIntro: string;
    overlayRole: string;
    toolkitLabel: string;
    toolkitHeading: string;
    toolkitDesc: string;
    eduTitle: string;
    eduHint: string;
    eduBlockTitle: string;
    langBlockTitle: string;
    langNote: string;
    quickFacts: {
      locationLabel: string;
      locationValue: string;
      roleLabel: string;
      roleValue: string;
      focusLabel: string;
      focusValue: string;
    };
  };
  menu: {
    home: string;
    about: string;
    projects: string;
    contact: string;
  };
  works: {
    eyebrow: string;
    highlightsTitle?: string;
    back?: string;
    visit?: string;
    technologies?: string;
    statusCurrent?: string; // ป้าย "Current project" ของโปรเจกต์ที่ยังทำอยู่
    items: Record<
      string,
      {
        title?: string;
        subtitle?: string;
        description?: string;
        highlights?: string[];
        details?: { title: string; items: string[] }[];
        phases?: {
          year: string;
          title?: string;
          description?: string;
          highlights?: string[];
        }[];
      }
    >;
  };
  contact: {
    badge: string;
    title: string;
    sections: {
      email: string;
      github: string;
      social: string;
    };
    form: {
      title: string;
      desc: string;
      nameLabel: string;
      emailLabel: string;
      messageLabel: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      messagePlaceholder: string;
      send: string;
    };
    cards: {
      emailLabel: string;
      emailValue: string;
      githubLabel: string;
      githubValue: string;
      instagramLabel: string;
      instagramValue: string;
      facebookLabel: string;
      facebookValue: string;
      lineLabel: string;
      lineValue: string;
      phoneLabel: string;
      phoneValue: string;
    };
  };
};

const locales: Record<Language, LocalePack> = {
  en: {
    hero: {
      line1: "HI,",
      line2: "I AM MARISA KHUMSAP",
      line3: "YOU CAN CALL ME MARISA",
      tagline: "I’m a front-end web developer",
      resume: "Resume",
    },
    about: {
      eyebrow: "About me",
      headline: "I design and build production-ready web experiences.",
      lede: "Frontend Developer based in Bangkok. I combine visual design sense with frontend engineering—shipping interfaces that feel intentional, fast, and reliable.",
      impact:
        "Built and shipped production features across web & mobile—focused on polish, performance, and real-user workflows.",
      overlayIntro: "I’m",
      overlayRole: "Frontend Developer",
      toolkitLabel: "Technical Skills",
      toolkitHeading: "Tools I use to ship UI",
      toolkitDesc:
        "Frameworks, languages, and tools I use daily to build fast, maintainable, production-ready interfaces.",
      eduTitle: "Education & Languages",
      eduHint: "Background and communication level for work collaboration.",
      eduBlockTitle: "Education",
      langBlockTitle: "Languages",
      langNote: "* English level can be improved quickly with real-work usage.",
      quickFacts: {
        locationLabel: "Location",
        locationValue: "Bangkok, Thailand",
        roleLabel: "Role",
        roleValue: "Frontend Developer @ SynoraLab",
        focusLabel: "Focus",
        focusValue: "UI/UX • Performance • Localization",
      },
    },
    menu: {
      home: "Home",
      about: "About",
      projects: "Projects",
      contact: "Contact",
    },
    works: {
      eyebrow: "Selected work",
      highlightsTitle: "Primary Responsibilities",
      back: "All projects",
      visit: "Visit",
      technologies: "Technologies",
      statusCurrent: "Current project",
      items: {
        otop: {
          title: "OTOP Product Champion (OPC)",
          subtitle: "Web application",
          description:
            "A full-cycle OTOP program management web application, covering vendor/product registration, multi-level evaluation, certificate issuance, and warehouse/shipping management, with reports and dashboards for administrators.\nCore modules:\n- Product/vendor registration (Registration)\n- Multi-level product evaluation (Evaluation level 1–3 by category)\n- Certificate/document issuance (Certification)\n- Warehouse and shipping management (Warehouse & Transport/Shipping)\n- Status tracking across processes (Tracking)\n- Reports and dashboards (Reports/Public Reports)\n- User and role management / back office (Account/Back-office)\n- Forms, reference data, and search (Form/Lookup/Search)",
          highlights: [
            "Contributed to the design and development of the event’s web application",
            "Delivered on-stage training and live demos on event day",
            "On-site support for guidance, feedback collection, and coordination with the team",
          ],
          phases: [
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
        },
        luckydose: {
          title: "Luckydose",
          subtitle: "E-commerce web application",
          description:
            "An e-commerce web application with customer, admin, and partner portals, integrated with ordering, payments, coupons, and reporting.\nCustomer:\n- Home, Information, Intro, Group/Collection pages\n- Collection/package selection, form input, order summary\n- Order creation, payment, and status tracking\n- Customer profile and coupon management\nAdmin:\n- System overview and key metrics\n- Collection creation/editing and internal pages\n- Grouping and ordering collections for display\n- Order management\n- Customer list and details\n- Coupon and partner management\n- Order/collection reports\n- Display management tools\nPartner:\n- Partner portal for managing collection/campaign data\n- Integration points for coupons/campaigns with the core system",
          highlights: [
            "Owned the frontend end-to-end from build to delivery",
            "Presented work, gathered feedback, and handled updates directly with the client",
            "Provided feature guidance and performed QA for the first time",
          ],
          phases: [
            {
              year: "2024 — Present",
              title: "Production platform (ongoing)",
            },
          ],
        },
        lifeexpo: {
          title: "Life Expo",
          subtitle: "Event web application / platform",
          description:
            "An annual health event, held once a year — I have built and maintained its platform for two consecutive years, carrying each edition's requirements over from the previous one.\nA health-event web application and admin platform (Life Expo One‑Shot Event) for booth check-ins and health screening results. Users sign in via LINE LIFF, scan QR codes to check in at booths, record health data, and track progress. Includes AI health insights and data export for organizational use.\nCore modules:\n- Event web app (React/Vite): usage pages, QR scanning, forms, progress tracking\n- API services (Hono/Bun + PostgreSQL/Prisma)\n- Authentication via LINE LIFF + JWT\n- User profile (Life Passport) and booth progress tracking\n- Booth and booth group management with QR check-in and scoring\n- AI Insights for health analysis (Thai/English output)\n- Export for CDP/external reporting\n- Health checks and rate limiting for large events",
          highlights: [
            "Initiated the project and defined the frontend architecture and stack with the tech lead",
            "Assigned tasks to another frontend engineer, reviewed code before merge, and mentored a junior",
            "Presented to the client and estimated timelines and scope for the team",
          ],
          phases: [
            {
              year: "2025 — Present",
              title: "Annual event platform — 2nd edition (ongoing)",
            },
          ],
        },
        charge24: {
          title: "24Charge",
          subtitle: "Mobile application",
          description:
            "A mobile app for locating and renting power banks from kiosks, with web/desktop support. Users find nearby kiosks, scan QR to start rentals, track rental status and fees, return at partner kiosks, and manage payments and discounts.\nCore modules:\n- Membership and phone/OTP verification\n- Map and nearby kiosk search with availability/return status\n- QR scan to start rental and view kiosk details\n- Active rental tracking\n- Rental history and successful return flow\n- Payments and deposits (Wallet/Card/QR as configured)\n- Wallet, top-up, and balance display\n- Coupons and campaign discounts\n- Notifications (Push Notification)\n- Help/FAQ and support contact\n- Settings, language, and location/camera permissions",
          highlights: [
            "First solo project building with Flutter and Dart",
            "Learned under tight timelines and iterated through real issues",
            "Presented to the client and delivered production features",
          ],
          phases: [
            { year: "2025 — Present", title: "Mobile application (ongoing)" },
          ],
        },
      },
    },
    contact: {
      badge: "Contact",
      title: "Let’s build something together",
      sections: {
        email: "Email",
        github: "GitHub",
        social: "Social",
      },
      form: {
        title: "Send me a message",
        desc: "Tell me about a project or collaboration and I'll reply soon.",
        nameLabel: "Your name",
        emailLabel: "Your email",
        messageLabel: "Message",
        namePlaceholder: "e.g. Jane Doe",
        emailPlaceholder: "you@example.com",
        messagePlaceholder: "Tell me about your project…",
        send: "Send message",
      },
      cards: {
        emailLabel: "Email",
        emailValue: "marisa@khumsap@gamil.com",
        githubLabel: "GitHub",
        githubValue: "github.com/Marisasep",
        instagramLabel: "Instagram",
        instagramValue: "@callminename._",
        facebookLabel: "Facebook",
        facebookValue: "facebook.com/marisa.khumsap",
        lineLabel: "LINE ID",
        lineValue: "062-843-6534",
        phoneLabel: "Phone",
        phoneValue: "085-549-9543",
      },
    },
  },
  th: {
    hero: {
      line1: "สวัสดี,",
      line2: "ฉันชื่อ มาริษา ขุมทรัพย์",
      line3: "เรียกว่า มาย ก็ได้",
      tagline: "ฉันเป็นนักพัฒนาเว็บฝั่ง Front-end",
      resume: "เรซูเม่",
    },
    about: {
      eyebrow: "เกี่ยวกับฉัน",
      headline: "ฉันออกแบบและพัฒนาเว็บที่พร้อมใช้งานจริง",
      lede: "นักพัฒนา Frontend ในกรุงเทพฯ ผสมผสานดีไซน์กับวิศวกรรมเว็บ ส่งมอบประสบการณ์ที่ตั้งใจ รวดเร็ว และเชื่อถือได้",
      impact:
        "พัฒนาฟีเจอร์ระดับโปรดักชันทั้งเว็บและโมบาย โฟกัสความเนี้ยบ ประสิทธิภาพ และการใช้งานจริงของผู้ใช้",
      overlayIntro: "ฉันคือ",
      overlayRole: "นักพัฒนา Frontend",
      toolkitLabel: "ทักษะทางเทคนิค",
      toolkitHeading: "เครื่องมือที่ใช้สร้าง UI",
      toolkitDesc:
        "เฟรมเวิร์ก ภาษา และเครื่องมือที่ใช้ทุกวันเพื่อสร้างอินเทอร์เฟซที่เร็วและดูแลรักษาง่าย",
      eduTitle: "การศึกษา & ภาษา",
      eduHint: "พื้นฐานการศึกษาและระดับภาษาสำหรับการทำงานร่วมกัน",
      eduBlockTitle: "การศึกษา",
      langBlockTitle: "ภาษา",
      langNote: "* ระดับภาษาอังกฤษพัฒนาต่อได้เร็วเมื่อใช้งานจริง",
      quickFacts: {
        locationLabel: "ที่อยู่",
        locationValue: "กรุงเทพฯ ประเทศไทย",
        roleLabel: "ตำแหน่ง",
        roleValue: "Frontend Developer @ SynoraLab",
        focusLabel: "จุดสนใจ",
        focusValue: "UI/UX • Performance • Localization",
      },
    },
    menu: {
      home: "หน้าแรก",
      about: "เกี่ยวกับฉัน",
      projects: "โปรเจกต์",
      contact: "ติดต่อฉัน",
    },
    works: {
      eyebrow: "ผลงานที่เลือกมา",
      highlightsTitle: "หน้าที่หลัก",
      back: "ทุกโปรเจกต์",
      visit: "เยี่ยมชม",
      technologies: "เทคโนโลยี",
      statusCurrent: "โปรเจกต์ปัจจุบัน",
      items: {
        otop: {
          title: "OTOP Product Champion (OPC)",
          subtitle: "เว็บแอปพลิเคชัน",
          description:
            "เว็บแอปพลิเคชันบริหารจัดการโครงการ OTOP แบบครบวงจร ตั้งแต่รับสมัคร/ลงทะเบียนผู้ประกอบการและสินค้า ประเมินและให้คะแนนหลายระดับ ออกใบรับรอง ไปจนถึงจัดการคลังสินค้า/การขนส่ง พร้อมระบบรายงานสถิติและแดชบอร์ดสำหรับผู้ดูแล\nระบบหลักที่มี:\n- ลงทะเบียนสินค้าและผู้ประกอบการ (Registration)\n- ประเมินและให้คะแนนสินค้า (Evaluation ระดับ 1–3 ตามหมวดสินค้า)\n- ออกใบรับรอง/เอกสารประกอบ (Certification)\n- คลังสินค้าและการขนส่ง (Warehouse & Transport/Shipping)\n- ติดตามสถานะสินค้า/กระบวนการ (Tracking)\n- รายงานสถิติและแดชบอร์ด (Reports/Public Reports)\n- ระบบผู้ใช้และบทบาท/หลังบ้าน (Account/Back-office)\n- แบบฟอร์มและข้อมูลอ้างอิง/ค้นหา (Form/Lookup/Search)",
          highlights: [
            "มีส่วนร่วมในการออกแบบและพัฒนาเว็บแอปพลิเคชันของงาน",
            "สอนการใช้งานและเดโมสดหน้าเวทีในวันงานจริง",
            "ประจำหน้างานเพื่อแนะนำการใช้งาน รับฟีดแบ็ก และประสานแก้ไขปัญหากับทีม",
          ],
          phases: [
            { year: "2024", title: "เว็บแพลตฟอร์ม" },
            {
              year: "2026",
              title: "แอปจัดส่งสินค้า (Flutter)",
              description:
                "แอปพลิเคชันจัดส่งสินค้าข้ามแพลตฟอร์ม พัฒนาด้วย Flutter สำหรับ Android ขยายแพลตฟอร์ม OTOP ออกสู่หน้างานจริง รองรับออฟไลน์เป็นหลัก: พนักงานส่งอัปเดตสถานะการจัดส่งได้แม้ไม่มีสัญญาณ แล้วข้อมูลจะซิงก์เมื่อกลับมาออนไลน์ คนขับเห็นจุดหมายที่ต้องส่งสินค้าแต่ละชิ้น ผู้จัดส่งติดตามได้ว่าสินค้าแต่ละชิ้นอยู่ที่ไหน และแนบหลักฐานการจัดส่งได้ทุกเที่ยวส่ง",
              highlights: [
                "อัปเดตสถานะแบบออฟไลน์ก่อน แล้วซิงก์เมื่อเชื่อมต่ออีกครั้ง",
                "มุมมองคนขับ: ต้องส่งสินค้าแต่ละชิ้นที่ไหน",
                "มุมมองผู้จัดส่ง: สินค้าแต่ละชิ้นอยู่ที่ไหนตอนนี้",
                "แนบหลักฐานการจัดส่งต่อเที่ยวส่ง",
              ],
            },
          ],
        },
        luckydose: {
          title: "Luckydose",
          subtitle: "เว็บแอปอีคอมเมิร์ซ",
          description:
            "เว็บแอปอีคอมเมิร์ซที่มีทั้งหน้าลูกค้า หน้าหลังบ้าน และหน้าคู่ค้า เชื่อมกับระบบสั่งซื้อ ชำระเงิน คูปอง และรายงานแบบครบวงจร\nลูกค้า:\n- หน้า Home, Information, Intro, Group/Collection\n- เลือกคอลเลกชัน/หน้าแพ็กเกจ กรอกข้อมูล สรุปคำสั่งซื้อ\n- สร้างออเดอร์ ชำระเงิน ตรวจสถานะออเดอร์/สำเร็จ\n- โปรไฟล์ลูกค้า แก้ไขข้อมูล ดูคูปองของฉัน\nหลังบ้าน (Admin):\n- ภาพรวมระบบ/สถิติหลัก\n- สร้าง/แก้ไขคอลเลกชันและหน้าภายในคอลเลกชัน\n- จัดกลุ่มและจัดลำดับคอลเลกชันบนหน้าแสดงผล\n- ดูและจัดการออเดอร์\n- รายการลูกค้าและรายละเอียด\n- จัดการคูปองและพาร์ทเนอร์\n- รายงานแยกตามออเดอร์และคอลเลกชัน\n- หน้าเครื่องมือจัดการหน้าแสดงผล/การแสดงผลบางส่วน\nพาร์ทเนอร์:\n- พื้นที่สำหรับพาร์ทเนอร์เข้าจัดการข้อมูลที่เกี่ยวข้องกับคอลเลกชัน/แคมเปญของตน\n- จุดเชื่อมต่อคูปอง/แคมเปญร่วมกับระบบหลัก",
          highlights: [
            "พัฒนาและส่งมอบโปรเจกต์ฝั่ง Frontend ตั้งแต่ต้นจนจบ",
            "พรีเซนต์งาน รับฟีดแบ็ก และปรับแก้/อัปเดตงานกับลูกค้าโดยตรง",
            "ให้คำแนะนำด้านฟีเจอร์ต่างๆ และรับบท QA ให้โปรเจกต์เป็นครั้งแรก",
          ],
          phases: [
            {
              year: "2024 — ปัจจุบัน",
              title: "แพลตฟอร์ม production (ยังดำเนินการอยู่)",
            },
          ],
          details: [
            {
              title: "Customer",
              items: [
                "Browse/Explore: หน้า Home, Information, Intro, Group/Collection",
                "Purchase Flow: เลือกคอลเลกชัน/หน้าแพ็กเกจ กรอกข้อมูล สรุปคำสั่งซื้อ",
                "Order & Payment: สร้างออเดอร์ ชำระเงิน ตรวจสถานะออเดอร์/สำเร็จ",
                "Profile: โปรไฟล์ลูกค้า แก้ไขข้อมูล ดูคูปองของฉัน",
              ],
            },
            {
              title: "Backoffice (Admin)",
              items: [
                "Dashboard: ภาพรวมระบบ/สถิติหลัก",
                "Collections: สร้าง/แก้ไขคอลเลกชันและหน้าภายในคอลเลกชัน",
                "Group Collections: จัดกลุ่มและจัดลำดับคอลเลกชันบนหน้าแสดงผล",
                "Orders: ดูและจัดการออเดอร์",
                "Customers: รายการลูกค้าและรายละเอียด",
                "Coupons & Partners: จัดการคูปองและพาร์ทเนอร์",
                "Reports: รายงานแยกตามออเดอร์และคอลเลกชัน",
                "Manage Page: หน้าเครื่องมือจัดการหน้าแสดงผล/การแสดงผลบางส่วน",
              ],
            },
            {
              title: "Partner",
              items: [
                "Partner Portal: พื้นที่สำหรับพาร์ทเนอร์เข้าจัดการข้อมูลที่เกี่ยวข้องกับคอลเลกชัน/แคมเปญของตน",
                "Integration: จุดเชื่อมต่อคูปอง/แคมเปญร่วมกับระบบหลัก",
              ],
            },
            {
              title: "Tech Stack — Frontend (Customer/Admin/Partner)",
              items: [
                "Framework: Next.js 15 (React 19), TypeScript",
                "UI/Design System: Tailwind CSS + Radix UI + Ant Design + FontAwesome/Phosphor",
                "State/Data: TanStack React Query, Zustand",
                "Auth/Session: NextAuth, iron-session",
                "i18n: i18next/react-i18next",
                "Analytics/Monitoring: Sentry",
                "Charts/Reports: Chart.js, Recharts",
                "Other: framer-motion, react-hook-form, zod (client-side validation), axios",
              ],
            },
            {
              title: "Tech Stack — Backend (API)",
              items: [
                "Framework: NestJS (Fastify)",
                "Language: TypeScript",
                "Validation: Zod (nestjs-zod)",
                "API Doc: Swagger (NestJS Swagger)",
                "Mailer: nodemailer",
                "Scheduler: @nestjs/schedule",
                "HTTP Client: axios",
              ],
            },
            {
              title: "Tech Stack — Database & Data Layer",
              items: [
                "Database: PostgreSQL",
                "ORM/DB Toolkit: Prisma (Prisma Client) + Kysely types generation",
                "Migrations/Schema: Prisma schema",
              ],
            },
            {
              title: "Tech Stack — Search",
              items: ["Typesense (มีเอกสาร sync/search)"],
            },
            {
              title: "Tech Stack — Payment/Integrations",
              items: [
                "Omise (payment)",
                "KPayment/Line Pay (ฝั่ง client มีใช้งาน)",
                "Firebase (client SDK)",
              ],
            },
            {
              title: "Tech Stack — Architecture/Repo",
              items: ["Monorepo: Turborepo + pnpm workspaces"],
            },
            {
              title: "Responsibilities",
              items: [
                "ทำในส่วนของ frontend ทั้งหมด",
                "รับ requirement จากลูกค้าโดยตรง",
                "พรีเซ้นงานให้ทีมและลูกค้าดู",
                "คอย support ลูกค้าเมื่อเกิดปัญหา",
              ],
            },
          ],
        },
        lifeexpo: {
          title: "Life Expo",
          subtitle: "เว็บแอป/แพลตฟอร์มอีเวนต์",
          description:
            "งานอีเวนต์สุขภาพที่จัดขึ้นปีละครั้ง — ฉันดูแลแพลตฟอร์มของงานนี้ต่อเนื่องมาเป็นปีที่ 2 โดยสานต่อความต้องการของแต่ละปีจากรุ่นก่อนหน้า\nเว็บแอป/แพลตฟอร์มอีเวนต์สุขภาพ (Life Expo One‑Shot Event) ที่ทำหน้าที่เป็นเว็บแอปสำหรับผู้ร่วมงานและระบบหลังบ้านเพื่อเก็บข้อมูลการเข้าบูธและผลการคัดกรองสุขภาพแบบครบวงจร โดยผู้ใช้ล็อกอินผ่าน LINE LIFF สแกน QR เพื่อเช็คอินแต่ละบูธ กรอก/บันทึกผลสุขภาพ และดูความคืบหน้าการเข้าร่วมกิจกรรม พร้อมระบบวิเคราะห์สุขภาพด้วย AI และระบบส่งออกข้อมูลสำหรับใช้งานต่อในองค์กร\nระบบหลักที่มีในโปรเจค:\n- ระบบเว็บแอป (React/Vite) สำหรับผู้เข้าร่วมงาน: หน้าใช้งาน, สแกน QR, กรอกแบบฟอร์ม, ดูความคืบหน้า\n- ระบบ API (Hono/Bun + PostgreSQL/Prisma) สำหรับจัดการข้อมูลผู้ใช้และกิจกรรม\n- ระบบยืนยันตัวตนผ่าน LINE LIFF + JWT\n- ระบบโปรไฟล์ผู้ใช้ (Life Passport) และติดตามความคืบหน้าในการเข้าบูธ\n- ระบบบูธและกลุ่มบูธ: รายการบูธ, ข้อมูลบูธ, เช็คอินบูธด้วย QR, บันทึกผล/คะแนน\n- ระบบ AI Insights วิเคราะห์ข้อมูลสุขภาพ (รองรับผลลัพธ์ทั้งไทยและอังกฤษ)\n- ระบบ Export ข้อมูลผู้ใช้/บูธสำหรับการเชื่อมต่อ CDP หรือรายงานภายนอก\n- ระบบ Health Check และ Rate Limiting สำหรับความเสถียรในงานอีเวนต์ขนาดใหญ่",
          highlights: [
            "เริ่มต้นโปรเจกต์และวางสถาปัตยกรรม Frontend ร่วมกำหนด tech stack กับ tech lead",
            "แบ่งงานให้ฟร้อนเอนต์คนอื่น พร้อมรีวิวโค้ดก่อนรวมเข้าโค้ดหลัก และให้คำแนะนำกกลับไป",
            "พรีเซนต์งานกับลูกค้า รับฟังฟีดแบ็ก และปรับแก้ตามที่ได้รับ",
          ],
          phases: [
            {
              year: "2025 — ปัจจุบัน",
              title: "แพลตฟอร์มอีเวนต์ประจำปี — ปีที่ 2 (ยังดำเนินการอยู่)",
            },
          ],
        },
        charge24: {
          title: "24Charge",
          subtitle: "แอปพลิเคชั่นมือถือ",

          description:
            "แอปพลิเคชั่นมือถือสำหรับค้นหาและเช่าพาวเวอร์แบงก์จากตู้ให้บริการ พร้อมรองรับเวอร์ชันเว็บ/เดสก์ท็อป  ผู้ใช้สามารถค้นหาตู้ใกล้ตัว สแกน QR เพื่อเริ่มเช่า ติดตามสถานะการเช่าและค่าใช้จ่าย คืนพาวเวอร์แบงก์ที่ตู้ในเครือ พร้อมจัดการการชำระเงินและรับส่วนลดได้ในแอป\nระบบ/โมดูลหลักของโปรเจกต์:\n- ระบบสมาชิกและยืนยันตัวตนด้วยเบอร์โทร + OTP\n- ระบบแผนที่และค้นหาตู้ใกล้เคียง พร้อมสถานะว่าง/คืนได้\n- ระบบสแกน QR เพื่อเริ่มเช่าและดูรายละเอียดตู้\n- ระบบเช่าและติดตามสถานะการเช่าปัจจุบัน\n- ระบบประวัติการเช่าและหน้าคืนสำเร็จ\n- ระบบการชำระเงินและค่ามัดจำ (รองรับ Wallet/บัตร/QR ตามการตั้งค่า)\n- ระบบกระเป๋าเงิน/เติมเงิน/แสดงยอดคงเหลือ\n- ระบบคูปองและแคมเปญส่วนลด\n- ระบบแจ้งเตือน (Push Notification)\n- ระบบช่วยเหลือ/FAQ และการติดต่อซัพพอร์ต\n- ระบบตั้งค่า/ภาษา/สิทธิ์การเข้าถึงตำแหน่งและกล้อง",
          highlights: [
            "โปรเจกต์แรกที่พัฒนา Flutter และ Dart ด้วยตนเองทั้งหมด",
            "เรียนรู้ภายใต้เวลาจำกัดและแก้ไขจากปัญหาจริงระหว่างพัฒนา",
            "พรีเซนต์งานให้ลูกค้าและส่งมอบฟีเจอร์ใช้งานจริง",
          ],
          phases: [
            { year: "2025 — ปัจจุบัน", title: "แอปมือถือ (ยังดำเนินการอยู่)" },
          ],
        },
      },
    },
    contact: {
      badge: "ติดต่อ",
      title: "มาร่วมสร้างสิ่งดี ๆ ด้วยกัน",
      sections: {
        email: "อีเมล",
        github: "กิตฮับ",
        social: "โซเชียล",
      },
      form: {
        title: "ส่งข้อความหาฉัน",
        desc: "เล่าเรื่องโปรเจกต์หรือการร่วมงานมาได้เลย จะรีบตอบกลับ",
        nameLabel: "ชื่อของคุณ",
        emailLabel: "อีเมลของคุณ",
        messageLabel: "ข้อความ",
        namePlaceholder: "เช่น สมชาย ใจดี",
        emailPlaceholder: "you@example.com",
        messagePlaceholder: "เล่าเรื่องโปรเจกต์ของคุณให้ฟังหน่อย…",
        send: "ส่งข้อความ",
      },
      cards: {
        emailLabel: "อีเมล",
        emailValue: "marisa@khumsap@gamil.com",
        githubLabel: "GitHub",
        githubValue: "github.com/Marisasep",
        instagramLabel: "อินสตาแกรม",
        instagramValue: "@callminename._",
        facebookLabel: "เฟซบุ๊ก",
        facebookValue: "facebook.com/marisa.khumsap",
        lineLabel: "LINE ID",
        lineValue: "062-843-6534",
        phoneLabel: "โทรศัพท์",
        phoneValue: "085-549-9543",
      },
    },
  },
  "zh-CN": {
    hero: {
      line1: "你好，",
      line2: "我是 Marisa Khumsap",
      line3: "可以叫我 Marisa",
      tagline: "我是前端开发者",
      resume: "简历",
    },
    about: {
      eyebrow: "关于我",
      headline: "我设计并构建可投入生产的网页体验",
      lede: "前端开发者，常驻曼谷。结合视觉设计与前端工程，交付有质感、快速且可靠的界面。",
      impact:
        "在网页和移动端交付生产功能，专注细节、性能，以及真实用户工作流。",
      overlayIntro: "我是",
      overlayRole: "前端开发者",
      toolkitLabel: "技术技能",
      toolkitHeading: "我用来交付 UI 的工具",
      toolkitDesc: "日常使用的框架、语言和工具，用于构建快速、易维护的界面。",
      eduTitle: "教育与语言",
      eduHint: "用于合作的背景与沟通水平",
      eduBlockTitle: "教育",
      langBlockTitle: "语言",
      langNote: "* 英语水平在真实工作场景下可快速提升",
      quickFacts: {
        locationLabel: "所在地",
        locationValue: "泰国曼谷",
        roleLabel: "职位",
        roleValue: "Frontend Developer @ SynoraLab",
        focusLabel: "专长",
        focusValue: "UI/UX • 性能 • 本地化",
      },
    },
    menu: {
      home: "首页",
      about: "关于",
      projects: "项目",
      contact: "联系",
    },
    works: {
      eyebrow: "精选作品",
      highlightsTitle: "主要职责",
      back: "全部项目",
      visit: "访问网站",
      technologies: "技术栈",
      statusCurrent: "进行中项目",
      items: {
        otop: {
          title: "OTOP Product Champion (OPC)",
          subtitle: "网页平台",
          description:
            "面向 OTOP 项目的全流程管理网页应用，涵盖商家/商品报名注册、多层级评估评分、证书发放、仓储与物流管理，并提供报表与后台仪表板。\n核心模块：\n- 商品与商家注册（Registration）\n- 多层级商品评估（Evaluation 1–3 级，按品类）\n- 证书/文件发放（Certification）\n- 仓储与运输管理（Warehouse & Transport/Shipping）\n- 流程/状态追踪（Tracking）\n- 报表与仪表板（Reports/Public Reports）\n- 用户与角色/后台管理（Account/Back-office）\n- 表单、参考数据与搜索（Form/Lookup/Search）",
          highlights: [
            "参与活动网站的设计与开发",
            "活动当天在舞台现场进行培训与演示",
            "驻场支持，提供使用指导、收集反馈并协调团队修复问题",
          ],
          phases: [
            { year: "2024", title: "网页平台" },
            {
              year: "2026",
              title: "配送应用（Flutter）",
              description:
                "使用 Flutter 为 Android 构建的跨平台配送应用，将 OTOP 平台延伸到一线现场。离线优先：配送员在无网络时也能更新配送状态，恢复联网后自动同步。司机可查看每件包裹的送达地点，调度员可跟踪每件包裹的当前位置，并可为每次签收附上送达凭证。",
              highlights: [
                "离线优先的状态更新，联网后自动同步",
                "司机视图：每件包裹的送达地点",
                "调度视图：每件包裹的当前位置",
                "每次派送可附送达凭证",
              ],
            },
          ],
        },
        luckydose: {
          title: "Luckydose 平台",
          subtitle: "在线平台",
          description:
            "包含客户端、后台与合作伙伴端的电商网页应用，整合订单、支付、优惠券与报表。\n客户：\n- 首页/信息/介绍/分组与合集页面\n- 选择合集/方案、填写信息、订单汇总\n- 下单与支付、订单状态追踪\n- 个人资料与优惠券管理\n后台：\n- 系统概览与关键指标\n- 合集与内部页面的创建/编辑\n- 合集分组与排序\n- 订单管理\n- 客户列表与详情\n- 优惠券与合作伙伴管理\n- 订单/合集报表\n- 展示页管理工具\n合作伙伴：\n- 合作伙伴入口管理其合集/活动数据\n- 与核心系统的优惠券/活动集成接口",
          highlights: [
            "负责前端从搭建到交付的全流程",
            "亲自向客户汇报成果，收集反馈并直接调整更新",
            "提供功能方案建议，并首次承担项目 QA 工作",
          ],
          phases: [{ year: "2024 — 至今", title: "生产平台（持续进行中）" }],
        },
        lifeexpo: {
          title: "Life Expo 网站",
          subtitle: "活动网站",
          description:
            "每年举办一次的健康主题活动——我已连续第二年负责其平台，并延续往年各届的需求。\n健康主题活动平台（Life Expo One‑Shot Event），包含参会者网页应用与后台系统，用于展位签到与健康筛检数据管理。用户通过 LINE LIFF 登录、扫描二维码签到，填写/记录健康结果并查看进度；并提供 AI 健康分析与数据导出。\n核心模块：\n- 活动网页应用（React/Vite）：使用页、扫码、表单、进度\n- API 服务（Hono/Bun + PostgreSQL/Prisma）\n- LINE LIFF + JWT 认证\n- 用户资料（Life Passport）与进度追踪\n- 展位/分组管理、二维码签到与评分记录\n- AI Insights 健康分析（支持中/泰双语结果）\n- 数据导出以对接 CDP/外部报表\n- Health Check 与限流，保障大型活动稳定性",
          highlights: [
            "启动项目并与技术负责人共同确定前端架构与技术栈",
            "为另一名前端分配任务，合并前进行代码审查并辅导新手",
            "向客户汇报并评估团队工作范围与时间",
          ],
          phases: [
            { year: "2025 — 至今", title: "年度活动平台——第二年（持续进行中）" },
          ],
        },
        charge24: {
          title: "24Charge 应用",
          subtitle: "移动应用",
          description:
            "用于查找并租借充电宝的移动应用，支持网页/桌面版本。用户可寻找附近柜机、扫码租借、追踪租借状态与费用、在合作柜机归还，并管理支付与优惠。\n核心模块：\n- 会员系统与手机号/OTP 验证\n- 地图与附近柜机查询（含可借/可还状态）\n- 扫码开启租借与柜机详情\n- 租借中状态追踪\n- 租借历史与归还成功页面\n- 支付与押金（按配置支持钱包/卡/二维码）\n- 钱包/充值/余额显示\n- 优惠券与活动折扣\n- 通知（Push Notification）\n- 帮助/FAQ 与客服联络\n- 设置、语言与位置/相机权限",
          highlights: [
            "首次独立使用 Flutter 与 Dart 完整开发",
            "在紧迫时程下学习并从实际问题中迭代",
            "向客户汇报并交付可用于生产的功能",
          ],
          phases: [{ year: "2025 — 至今", title: "移动应用（持续进行中）" }],
        },
      },
    },
    contact: {
      badge: "联系",
      title: "一起合作打造作品",
      sections: {
        email: "邮箱",
        github: "GitHub",
        social: "社交",
      },
      form: {
        title: "给我发消息",
        desc: "告诉我你的项目或合作想法，我会尽快回复。",
        nameLabel: "你的名字",
        emailLabel: "你的邮箱",
        messageLabel: "留言",
        namePlaceholder: "例如 张三",
        emailPlaceholder: "you@example.com",
        messagePlaceholder: "说说你的项目…",
        send: "发送消息",
      },
      cards: {
        emailLabel: "邮箱",
        emailValue: "marisa@khumsap@gamil.com",
        githubLabel: "GitHub",
        githubValue: "github.com/Marisasep",
        instagramLabel: "Instagram",
        instagramValue: "@callminename._",
        facebookLabel: "Facebook",
        facebookValue: "facebook.com/marisa.khumsap",
        lineLabel: "LINE ID",
        lineValue: "062-843-6534",
        phoneLabel: "Phone",
        phoneValue: "085-549-9543",
      },
    },
  },
  "zh-TW": {
    hero: {
      line1: "你好，",
      line2: "我是 Marisa Khumsap",
      line3: "可以叫我 Marisa",
      tagline: "我是前端開發者",
      resume: "履歷",
    },
    about: {
      eyebrow: "關於我",
      headline: "我設計並打造可上線的網頁體驗",
      lede: "前端開發者，常駐曼谷。結合視覺設計與前端工程，交付有質感、快速且可靠的介面。",
      impact: "在網頁與行動端交付正式功能，專注細節、效能與真實使用流程。",
      overlayIntro: "我是",
      overlayRole: "前端開發者",
      toolkitLabel: "技術技能",
      toolkitHeading: "我用來交付 UI 的工具",
      toolkitDesc: "每日使用的框架、語言與工具，用來打造快速且易維護的介面。",
      eduTitle: "學歷與語言",
      eduHint: "用於合作的背景與語言程度",
      eduBlockTitle: "學歷",
      langBlockTitle: "語言",
      langNote: "* 英文程度可在實際工作中快速提升",
      quickFacts: {
        locationLabel: "所在地",
        locationValue: "泰國曼谷",
        roleLabel: "職位",
        roleValue: "Frontend Developer @ SynoraLab",
        focusLabel: "專長",
        focusValue: "UI/UX • 效能 • 在地化",
      },
    },
    menu: {
      home: "首頁",
      about: "關於",
      projects: "專案",
      contact: "聯絡",
    },
    works: {
      eyebrow: "精選作品",
      highlightsTitle: "主要職責",
      back: "全部專案",
      visit: "造訪網站",
      technologies: "技術棧",
      statusCurrent: "進行中專案",
      items: {
        otop: {
          title: "OTOP Product Champion (OPC)",
          subtitle: "網頁平台",
          description:
            "OTOP 專案全流程管理網頁應用，涵蓋業者/商品報名註冊、多層級評分、證書發放、倉儲與物流管理，並提供報表與後台儀表板。\n核心模組：\n- 商品與業者註冊（Registration）\n- 多層級商品評估（Evaluation 1–3 級，依品類）\n- 證書/文件發放（Certification）\n- 倉儲與運輸管理（Warehouse & Transport/Shipping）\n- 流程/狀態追蹤（Tracking）\n- 報表與儀表板（Reports/Public Reports）\n- 使用者與角色/後台管理（Account/Back-office）\n- 表單、參考資料與搜尋（Form/Lookup/Search）",
          highlights: [
            "參與活動網站設計與開發",
            "活動當天於舞台現場進行培訓與示範",
            "駐場支援，提供使用指引、蒐集回饋並協調團隊修正問題",
          ],
          phases: [
            { year: "2024", title: "網頁平台" },
            {
              year: "2026",
              title: "配送應用（Flutter）",
              description:
                "以 Flutter 為 Android 打造的跨平台配送應用，將 OTOP 平台延伸至第一線現場。離線優先：配送員在無網路時也能更新配送狀態，恢復連線後自動同步。司機可查看每件包裹的送達地點，調度員可追蹤每件包裹的目前位置，並可為每次簽收附上送達憑證。",
              highlights: [
                "離線優先的狀態更新，連線後自動同步",
                "司機視圖：每件包裹的送達地點",
                "調度視圖：每件包裹的目前位置",
                "每次派送可附送達憑證",
              ],
            },
          ],
        },
        luckydose: {
          title: "Luckydose 平台",
          subtitle: "線上平台",
          description:
            "包含客戶端、後台與合作夥伴端的電商網頁應用，整合訂單、付款、優惠券與報表。\n客戶：\n- 首頁/資訊/介紹/群組與合集頁\n- 選擇合集/方案、填寫資訊、訂單彙總\n- 下單與付款、訂單狀態追蹤\n- 個人資料與優惠券管理\n後台：\n- 系統概覽與關鍵指標\n- 合集與內頁建立/編輯\n- 合集分組與排序\n- 訂單管理\n- 客戶清單與細節\n- 優惠券與合作夥伴管理\n- 訂單/合集報表\n- 顯示頁管理工具\n合作夥伴：\n- 合作夥伴入口管理其合集/活動資料\n- 與核心系統的優惠券/活動整合介面",
          highlights: [
            "負責前端從建置到交付的全流程",
            "向客戶簡報、收集回饋並直接調整更新",
            "提供功能方案建議，並首次擔任專案 QA",
          ],
          phases: [{ year: "2024 — 至今", title: "生產平台（持續進行中）" }],
        },
        lifeexpo: {
          title: "Life Expo 網站",
          subtitle: "活動網站",
          description:
            "每年舉辦一次的健康主題活動——我已連續第二年負責其平台，並延續往年各屆的需求。\n健康主題活動平台（Life Expo One‑Shot Event），包含參與者網頁應用與後台系統，用於展位簽到與健康篩檢資料管理。使用者透過 LINE LIFF 登入、掃描 QR 碼簽到，填寫/記錄健康結果並查看進度；並提供 AI 健康分析與資料匯出。\n核心模組：\n- 活動網頁應用（React/Vite）：使用頁、掃碼、表單、進度\n- API 服務（Hono/Bun + PostgreSQL/Prisma）\n- LINE LIFF + JWT 認證\n- 使用者資料（Life Passport）與進度追蹤\n- 展位/分組管理、QR 簽到與評分紀錄\n- AI Insights 健康分析（支援中/泰雙語結果）\n- 資料匯出以對接 CDP/外部報表\n- Health Check 與限流，確保大型活動穩定",
          highlights: [
            "啟動專案並與技術負責人共同訂定前端架構與技術堆疊",
            "指派另一名前端工作、合併前進行程式審查並指導新手",
            "向客戶簡報，並評估團隊工作範圍與時程",
          ],
          phases: [
            { year: "2025 — 至今", title: "年度活動平台——第二年（持續進行中）" },
          ],
        },
        charge24: {
          title: "24Charge 應用",
          subtitle: "行動應用",
          description:
            "用於尋找並租借行動電源的行動應用，並支援網頁/桌面版本。使用者可查詢附近機台、掃碼租借、追蹤租借狀態與費用、於合作機台歸還，並管理付款與折扣。\n核心模組：\n- 會員系統與手機/OTP 驗證\n- 地圖與附近機台查詢（含可借/可還狀態）\n- 掃碼啟動租借與機台詳情\n- 租借中狀態追蹤\n- 租借歷史與歸還成功頁\n- 付款與押金（依設定支援錢包/卡/QR）\n- 錢包/儲值/餘額顯示\n- 優惠券與活動折扣\n- 通知（Push Notification）\n- 幫助/FAQ 與客服聯繫\n- 設定、語言與位置/相機權限",
          highlights: [
            "首次獨立使用 Flutter 與 Dart 完整開發",
            "在緊迫時程下學習並從實際問題中迭代",
            "向客戶簡報並交付可用於正式環境的功能",
          ],
          phases: [{ year: "2025 — 至今", title: "行動應用（持續進行中）" }],
        },
      },
    },
    contact: {
      badge: "聯絡",
      title: "一起合作打造作品",
      sections: {
        email: "電子郵件",
        github: "GitHub",
        social: "社群",
      },
      form: {
        title: "傳訊息給我",
        desc: "告訴我你的專案或合作想法，我會盡快回覆。",
        nameLabel: "你的名字",
        emailLabel: "你的信箱",
        messageLabel: "留言",
        namePlaceholder: "例如 張三",
        emailPlaceholder: "you@example.com",
        messagePlaceholder: "說說你的專案…",
        send: "傳送訊息",
      },
      cards: {
        emailLabel: "電子郵件",
        emailValue: "marisa@khumsap@gamil.com",
        githubLabel: "GitHub",
        githubValue: "github.com/Marisasep",
        instagramLabel: "Instagram",
        instagramValue: "@callminename._",
        facebookLabel: "Facebook",
        facebookValue: "facebook.com/marisa.khumsap",
        lineLabel: "LINE ID",
        lineValue: "062-843-6534",
        phoneLabel: "Phone",
        phoneValue: "085-549-9543",
      },
    },
  },
};

export default locales;
