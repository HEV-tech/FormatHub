'use client';

import classes from './AboutHero.module.css';

export default function AboutHero() {
    const {
        heroSection,
        heroContainer,
        badge,
        heroTitleRow,
        heroTitle,
        heroDescription,
        heroText,
    } = classes;

    return (
        <section className={heroSection}>
            <div className={heroContainer}>
                <p className={badge}>DOCUMENTATION // V1.0.0</p>
                <div className={heroTitleRow}>
                    <h1 className={heroTitle}>FormatHub: Technical Deep-Dive</h1>
                </div>
                <div className={heroDescription}>
                    <p className={heroText}>
                        A high-performance file management and formatting environment
                        engineered for the modern developer. FormatHub operates as a
                        &ldquo;Technical Prism,&rdquo; treating data as light that can
                        be bent, filtered, and transformed with absolute precision.
                    </p>
                </div>
            </div>
        </section>
    );
}
