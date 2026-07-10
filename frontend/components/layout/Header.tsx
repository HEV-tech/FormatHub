"use client";
import { useState } from "react";
import classes from "./Header.module.css";

// Импорт иконок (все используют currentColor)
import Home from "../../public/icons/header/menu/Home";
import Tools from "../../public/icons/header/menu/Tools";
import Convert from "../../public/icons/header/menu/Convert";
import History from "../../public/icons/header/menu/History";
import Info from "../../public/icons/header/menu/Info";

const {
  header,
  headerContainer,
  logoWrapper,
  logoText,
  navMenu,
  menuWrapper,
  menuItem,
  menuIcon,
  iconActive,
  iconInactive,
  activeIndicator,
  headerActions,
  languageToggle,
  languageOption,
  languageRu,
  languageEn,
  langSeparator,
  headerDivider,
  themeToggle,
} = classes;

const menuItems = [
  { id: "home", Icon: Home },
  { id: "tools", Icon: Tools },
  { id: "convert", Icon: Convert },
  { id: "history", Icon: History },
  { id: "info", Icon: Info },
];

export default function Header() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <header className={header}>
      <div className={headerContainer}>
        {/* Логотип */}
        <div className={logoWrapper}>
          <span className={logoText}>FormatHub</span>
        </div>

        {/* Меню по центру */}
        <div className={navMenu}>
          <div className={menuWrapper}>
            {menuItems.map(({ id, Icon }, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={id}
                  className={menuItem}
                  onClick={() => setActiveIndex(index)}
                >
                  {isActive && <div className={activeIndicator} />}
                  <div className={`${menuIcon} ${isActive ? iconActive : iconInactive}`}>
                    <Icon />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Действия справа */}
        <div className={headerActions}>
          <div className={languageToggle}>
            <span className={`${languageOption} ${languageRu}`}>RU</span>
            <span className={langSeparator}>/</span>
            <span className={`${languageOption} ${languageEn}`}>EN</span>
          </div>
          <div className={headerDivider} />
          <img
            className={themeToggle}
            alt="Light theme SVG"
            src="https://c.animaapp.com/Gx9wMeaq/img/lightthemesvg.svg"
          />
        </div>
      </div>
    </header>
  );
}