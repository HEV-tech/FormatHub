'use client';

import classes from './AudienceSection.module.css';

export default function AudienceSection() {
    const {
        section,
        container,
        badge,
        cardsRow,
        card,
        cardTitle,
        cardHeading,
        cardText,
        cardTags,
        cardTag,
    } = classes;

    return (
        <section className={section}>
            <div className={container}>
                <p className={badge}>02 / AUDIENCE SEGMENTATION</p>
                <div className={cardsRow}>
                    {/* B2C */}
                    <div className={card}>
                        <div className={cardTitle}>
                            <h3 className={cardHeading}>General Users</h3>
                        </div>
                        <p className={cardText}>
                            Simple file format adjustments for daily tasks without the
                            complexity of CLI tools or expensive enterprise software.
                        </p>
                        <div className={cardTags}>
                            <span className={cardTag}>intuitive</span>
                            <span className={cardTag}>freemium</span>
                        </div>
                    </div>

                    {/* Pro */}
                    <div className={card}>
                        <div className={cardTitle}>
                            <h3 className={cardHeading}>Professional Devs</h3>
                        </div>
                        <p className={cardText}>
                            Mass transformation of raw data sets, code refactoring through
                            format changes, and rapid asset pipeline optimization.
                        </p>
                        <div className={cardTags}>
                            <span className={cardTag}>batch-mode</span>
                            <span className={cardTag}>CLI-ready</span>
                        </div>
                    </div>

                    {/* B2B */}
                    <div className={card}>
                        <div className={cardTitle}>
                            <h3 className={cardHeading}>Enterprise B2B</h3>
                        </div>
                        <p className={cardText}>
                            API-first integration for high-volume legacy data migration
                            and automated document processing workflows.
                        </p>
                        <div className={cardTags}>
                            <span className={cardTag}>SLA-gated</span>
                            <span className={cardTag}>on-premise</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
