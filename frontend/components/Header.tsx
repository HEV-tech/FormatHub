import classes from "./Header.module.css";

const {
  wrapper,
  container,
  brandWrapper,
  brandInner,
  brandText,
  menu,
  actions,
  languageSwitcher,
  languageItem,
  languageRu,
  languageEn,
  separatorWrapper,
  separatorText,
  divider,
  themeIcon,
} = classes;

export default function Header() {
  return (
    <div className={wrapper}>
      <div className={container}>
        <div className={brandWrapper}>
          <div className={brandInner}>
            <div className={brandText}>FormatHub</div>
          </div>
        </div>
        <img
          className={menu}
          alt="Menu"
          src="https://c.animaapp.com/Gx9wMeaq/img/menu.svg"
        />
        <div className={actions}>
          <div className={languageSwitcher}>
            <div className={languageItem}>
              <div className={languageRu}>RU</div>
            </div>
            <div className={separatorWrapper}>
              <div className={separatorText}></div>
            </div>
            <div className={languageItem}>
              <div className={languageEn}>EN</div>
            </div>
          </div>
        </div>
        <div className={divider} />
        <img
          className={themeIcon}
          alt="Light theme SVG"
          src="https://c.animaapp.com/Gx9wMeaq/img/lightthemesvg.svg"
        />
      </div>
    </div>
  );
};