import {
  DetailShell,
  LogoBlock,
  Description,
  Highlights,
  Phases,
  Screenshots,
  Technologies,
  Links,
  shotsOf,
  type WorkDetailProps,
} from "./works_detail";

/* Luckydose — layout เฉพาะโปรเจค ปรับที่นี่ */
const LuckyDoseDetail = ({
  work,
  highlightsTitle,
  backLabel,
}: WorkDetailProps) => {
  const shots = shotsOf(work);
  const [side, ...rest] = shots; // รูป desktop แยกไปวางข้างคำอธิบาย
  return (
    <DetailShell work={work} backLabel={backLabel}>
      <LogoBlock work={work} />
      {/* มีไทม์ไลน์แล้วไม่โชว์คำอธิบายซ้ำ — เฟสเดียวใช้ description/highlights ระดับ work */}
      <section className="grid gap-6 md:grid-cols-2 md:gap-8">
        <div className="grid content-start gap-5">
          {work.phases?.length ? (
            <Phases work={work} />
          ) : (
            <>
              <Description work={work} />
              <Highlights work={work} highlightsTitle={highlightsTitle} />
            </>
          )}
        </div>
        {side && (
          <figure className="m-0 self-start overflow-hidden rounded-xl border border-line bg-surface p-3">
            <img
              src={side.src}
              alt={side.alt ?? work.title}
              loading="lazy"
              className="block h-auto w-full object-contain"
            />
          </figure>
        )}
      </section>
      <Screenshots work={work} shots={rest} />
      <Links work={work} />
      <Technologies work={work} />
    </DetailShell>
  );
};

export default LuckyDoseDetail;
