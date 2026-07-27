"use client";

import { useRouter, usePathname } from "next/navigation";
import classes from "./Header.module.css";

// Импорт иконок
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
  { id: "home", Icon: Home, path: "/" },        // для главной используем "/"
  { id: "tools", Icon: Tools, path: "/tools" },
  { id: "convert", Icon: Convert, path: "/convert-test" },
  { id: "history", Icon: History, path: "/history" },
  { id: "info", Icon: Info, path: "/about" },
];

interface HeaderProps {
  locale?: string; // опционально, чтобы избежать ошибок
}

export default function Header({ locale = "en" }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();

  // Определяем активный пункт меню
  const getActiveIndex = () => {
    // Убираем локаль из пути (если есть)
    const pathWithoutLocale = pathname.replace(new RegExp(`^/${locale}`), "") || "/";
    // Для главной страницы pathWithoutLocale = "/" (после замены локали)
    // Для других страниц pathWithoutLocale = "/tools", "/convert" и т.д.
    return menuItems.findIndex((item) => item.path === pathWithoutLocale);
  };

  const activeIndex = getActiveIndex();

  const handleClick = (path: string) => {
    // Формируем полный путь с локалью
    router.push(`/${locale}${path}`);
  };

  return (
    <header className={header}>
      <div className={headerContainer}>
        {/* Логотип */}
        <div className={logoWrapper}>
          <span className={logoText}>FormatHub</span>
        </div>

        {/* Меню */}
        <div className={navMenu}>
          <div className={menuWrapper}>
            {menuItems.map(({ id, Icon, path }, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={id}
                  className={menuItem}
                  onClick={() => handleClick(path)}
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