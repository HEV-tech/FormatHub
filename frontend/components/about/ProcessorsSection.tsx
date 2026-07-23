'use client';

import classes from './ProcessorsSection.module.css';

const processors = [
    'SHARP_ENGINE',
    'FFMPEG_CORE',
    'PDF_LIB_NODE',
    'PRETTIER_AST',
    'JSON_TO_PROTO',
    'ZLIB_STREAM',
];

export default function ProcessorsSection() {
    const {
        section,
        container,
        badge,
        cardsRow,
        processorCard,
        processorLabel,
    } = classes;

    return (
        <section className={section}>
            <div className={container}>
                <p className={badge}>04 / CORE PROCESSORS</p>
                <div className={cardsRow}>
                    {processors.map((name) => (
                        <div key={name} className={processorCard}>
                            <p className={processorLabel}>{name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
