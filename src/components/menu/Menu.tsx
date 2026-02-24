// Menu.tsx
import type { Page } from "../../types/page";
import type { Language } from "../../types/language";
import "./menu.scss";
import locales from "../../locals";

type MenuProps = {
  setPage: React.Dispatch<React.SetStateAction<Page>>;
  language: Language;
};

const Menu = ({ setPage, language }: MenuProps) => {
  const t = locales[language]?.menu ?? locales.en.menu;

  return (
    <div className="menu">
      <div className="menu-container">
        <div className="menu-item" onClick={() => setPage("home")}>
          <span>01</span>
          <span>{t.home}</span>
        </div>
        <div className="menu-item" onClick={() => setPage("about")}>
          <span>02</span>
          <div>{t.about}</div>
        </div>

        <div className="menu-item" onClick={() => setPage("works")}>
          <span>03</span>
          <span>{t.projects}</span>
        </div>
        <div className="menu-item" onClick={() => setPage("contact")}>
          <span>04</span>
          <span>{t.contact}</span>
        </div>
      </div>
    </div>
  );
};

export default Menu;
