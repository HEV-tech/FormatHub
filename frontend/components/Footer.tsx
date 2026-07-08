import classes from "./Footer.module.css";
import GithubIcon from "../public/icons/footer/GithubIcon";

const {
  footerSubsection,
  container,
  leftSection,
  versionBadge,
  versionText,
  copyrightWrapper,
  footerText,
  rightSection,
  linkWrapper,
  divider,
  githubLink,
} = classes;

export default function Footer() {
  return (
    <div className={footerSubsection}>
      <div className={container}>
        <div className={leftSection}>
          <div className={versionBadge}>
            <div className={versionText}>FormatHub v1.0.0</div>
          </div>
          <div className={copyrightWrapper}>
            <div className={footerText}>© 2024 FormatHub Inc.</div>
          </div>
        </div>
        <div className={rightSection}>
          <div className={linkWrapper}>
            <div className={footerText}>Privacy Policy</div>
          </div>
          <div className={linkWrapper}>
            <div className={footerText}>Terms of Service</div>
          </div>
          <div className={divider} />
          <GithubIcon className={githubLink} aria-label="GitHub repository" />
        </div>
      </div>
    </div>
  );
}