import classes from "./CtaSection.module.css";

export default function CtaSection() {
    return (
        <section className={classes.cta}>
        <div className={classes.ctaContent}>
            <h2 className={classes.ctaTitle}>Ready to begin?</h2>
            <p className={classes.ctaDescription}>
            Drop your files and experience the fastest, most secure conversion
            <br />
            process available on the web.
            </p>
            <button className={classes.ctaButton}>
            <span className={classes.ctaButtonLabel}>Start Converting Now</span>
            </button>
        </div>
        </section>
    );
}