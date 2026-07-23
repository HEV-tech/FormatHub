'use client';

import classes from './CoreConceptSection.module.css';

export default function CoreConceptSection() {
    const {
        section,
        container,
        leftColumn,
        badge,
        sectionTitle,
        rightColumns,
        column,
        columnTitle,
        columnHeading,
        columnText,
    } = classes;

    return (
        <section className={section}>
            <div className={container}>
                <div className={leftColumn}>
                    <p className={badge}>01 / CONCEPT</p>
                    <h2 className={sectionTitle}>Integrity &amp; Performance</h2>
                </div>
                <div className={rightColumns}>
                    <div className={column}>
                        <div className={columnTitle}>
                            <h3 className={columnHeading}>Privacy First</h3>
                        </div>
                        <p className={columnText}>
                            Unlike traditional converters, FormatHub prioritizes
                            client-side processing where possible. Your data stays in
                            your browser&apos;s memory, shielded from unnecessary
                            server-side logging.
                        </p>
                    </div>
                    <div className={column}>
                        <div className={columnTitle}>
                            <h3 className={columnHeading}>Real-time WebSocket</h3>
                        </div>
                        <p className={columnText}>
                            For heavy lifting that requires our backend clusters, we
                            use low-latency WebSocket streams to provide
                            millisecond-accurate progress updates and instant result
                            streaming.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
