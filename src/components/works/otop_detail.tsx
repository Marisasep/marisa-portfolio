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

/* O-TOP — layout เฉพาะโปรเจค ปรับที่นี่ */
const OtopDetail = ({ work, highlightsTitle, backLabel }: WorkDetailProps) => (
  <DetailShell work={work} backLabel={backLabel}>
    <LogoBlock work={work} />
    {/* มีไทม์ไลน์รายปีแล้วไม่โชว์คำอธิบายซ้ำ */}
    {work.phases?.length ? (
      <Phases work={work} />
    ) : (
      <section className="grid gap-5">
        <Description work={work} />
        <Highlights work={work} highlightsTitle={highlightsTitle} />
      </section>
    )}
    <Screenshots work={work} />
    <Links work={work} />
    <Technologies work={work} />
  </DetailShell>
);

export default OtopDetail;
