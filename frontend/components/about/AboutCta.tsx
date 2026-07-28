import classes from './AboutCta.module.css';

export default function AboutCta() {
    const {
        section,
        glowTopRight,
        glowBottomLeft,
        ctaTitle,
        ctaText,
        buttonsRow,
        buttonPrimary,
        buttonSecondary,
    } = classes;

    return (
        <section className={section}>
            <div className={glowTopRight} />
            <div className={glowBottomLeft} />

            <h2 className={ctaTitle}>Contribute to the Prism</h2>
            <p className={ctaText}>
                FormatHub is open to the community. Explore our source, contribute
                modules, or integrate our API into your workflow.
            </p>
            <div className={buttonsRow}>
                <button className={buttonPrimary} type="button">
                    View on GitHub
                </button>
                <button className={buttonSecondary} type="button">
                    Read the Docs
                </button>
            </div>
        </section>
    );
}
