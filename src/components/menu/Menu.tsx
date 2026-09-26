// Menu.tsx
import type { Page } from "../../types/page";
import type { Language } from "../../types/language";
import locales from "../../locals";

type MenuProps = {
  setPage: React.Dispatch<React.SetStateAction<Page>>;
  language: Language;
};

// เลขนำหน้า + label — ซ้ำ 4 รายการ ดึงเป็น constant กันพิมพ์ผิด
const ITEM = "flex min-w-0 cursor-pointer items-center gap-3 text-[clamp(28px,7vw,70px)] font-light text-text transition-[transform,color] duration-300 hover:text-[color-mix(in_srgb,var(--text)_70%,transparent)] hover:translate-x-2.5 max-[768px]:gap-2.5 max-[768px]:hover:translate-x-1.5 max-[360px]:gap-2 max-[360px]:text-[28px] max-[360px]:hover:translate-x-1";
const NUM =
  "w-[2.2em] flex-none opacity-80 tabular-nums max-[360px]:w-8";
const LABEL = "min-w-0 overflow-hidden text-ellipsis whitespace-nowrap";

const Menu = ({ setPage, language }: MenuProps) => {
  const t = locales[language]?.menu ?? locales.en.menu;

  return (
    <div className="flex min-h-dvh w-full items-center justify-start overflow-hidden p-10 bg-[radial-gradient(circle_at_20%_20%,rgba(123,97,255,0.18),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(255,88,139,0.24),transparent_40%),color-mix(in_srgb,var(--bg)_88%,#0c0c1d_12%)] max-[768px]:p-5 max-[360px]:p-3.5">
      <div className="flex w-full max-w-225 flex-col gap-8 max-[768px]:gap-5 max-[360px]:gap-3.5">
        <div className={ITEM} onClick={() => setPage("home")}>
          <span className={NUM}>01</span>
          <span className={LABEL}>{t.home}</span>
        </div>
        <div className={ITEM} onClick={() => setPage("about")}>
          <span className={NUM}>02</span>
          <div className={LABEL}>{t.about}</div>
        </div>

        <div className={ITEM} onClick={() => setPage("works")}>
          <span className={NUM}>03</span>
          <span className={LABEL}>{t.projects}</span>
        </div>
        <div className={ITEM} onClick={() => setPage("contact")}>
          <span className={NUM}>04</span>
          <span className={LABEL}>{t.contact}</span>
        </div>
      </div>
    </div>
  );
};

export default Menu;
