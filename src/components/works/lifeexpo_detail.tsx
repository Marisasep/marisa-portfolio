import {
  DetailShell,
  LogoBlock,
  Description,
  Highlights,
  Phases,
  Screenshots,
  Technologies,
  Links,
  type WorkDetailProps,
} from "./works_detail";
import { asset } from "@/lib/utils";

/* Life Expo — layout เฉพาะโปรเจค ปรับที่นี่ */
const SIDE_IMAGE = asset("/images/projects/New_Sponsors_Poster_Nov_14_2025.jpg");

const LifeExpoDetail = ({
  work,
  highlightsTitle,
  backLabel,
}: WorkDetailProps) => (
  <DetailShell work={work} backLabel={backLabel}>
    <LogoBlock work={work} />
    <section className="grid gap-6 md:grid-cols-2 md:gap-8">
      <div className="grid content-start gap-5">
        <Description work={work} />
        {/* ไทม์ไลน์: อีเวนต์จัดปีละครั้ง ทำต่อเนื่องมา 2 ปี */}
        <Phases work={work} />
        <Highlights work={work} highlightsTitle={highlightsTitle} />
      </div>
      <figure className="m-0 self-start overflow-hidden rounded-xl border border-line bg-surface p-3">
        <img
          src={SIDE_IMAGE}
          alt={`${work.title} sponsor poster`}
          loading="lazy"
          className="block h-auto w-full object-contain"
        />
      </figure>
    </section>
    <Screenshots work={work} />
    <Links work={work} />
    <Technologies work={work} />
  </DetailShell>
);

export default LifeExpoDetail;
