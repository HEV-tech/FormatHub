import classes from "./Footer.module.css";
import GithubIcon from "../../public/icons/footer/GithubIcon";

const {
  footer,
  footerContainer,
  footerLeft,
  versionBadge,
  versionText,
  copyright,
  footerText,
  footerRight,
  footerLink,
  footerDivider,
  githubIcon,
} = classes;

export default function Footer() {
  return (
    <footer className={footer}>
      <div className={footerContainer}>
        <div className={footerLeft}>
          <div className={versionBadge}>
            <span className={versionText}>FormatHub v1.0.0</span>
          </div>
          <div className={copyright}>
            <span className={footerText}>© 2024 FormatHub Inc.</span>
          </div>
        </div>
        <div className={footerRight}>
          <div className={footerLink}>
            <span className={footerText}>Privacy Policy</span>
          </div>
          <div className={footerLink}>
            <span className={footerText}>Terms of Service</span>
          </div>
          <div className={footerDivider} />
          <GithubIcon className={githubIcon} aria-label="GitHub repository" />
        </div>
      </div>
    </footer>
  );
}