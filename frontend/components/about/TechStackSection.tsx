'use client';

import classes from './TechStackSection.module.css';

const frontendStack = [
    { index: '01', value: 'React / Next.js (19)' },
    { index: '02', value: 'TypeScript (5.6)' },
    { index: '03', value: 'CSS Modules + Variables' },
    { index: '04', value: 'Zustand (4.5)' },
];

const backendStack = [
    { index: '01', value: 'Express.js (4.21)' },
    { index: '02', value: 'Sharp (0.33)' },
    { index: '03', value: 'Socket.io (4.8)' },
    { index: '04', value: 'FFmpeg WASM' },
];

export default function TechStackSection() {
    const {
        section,
        container,
        headerRow,
        headerLeft,
        badge,
        sectionTitle,
        versionBadge,
        columnsRow,
        column,
        columnHeader,
        columnTitle,
        card,
        list,
        listItem,
        listIndex,
        listValue,
    } = classes;

    return (
        <section className={section}>
            <div className={container}>
                <div className={headerRow}>
                    <div className={headerLeft}>
                        <p className={badge}>03 / TECHNOLOGY STACK</p>
                        <h2 className={sectionTitle}>Built for the Next Decade</h2>
                    </div>
                    <div className={versionBadge}>
                        Node.js &gt;= 20.18 / npm 10.8+
                    </div>
                </div>
                <div className={columnsRow}>
                    {/* Frontend */}
                    <div className={column}>
                        <div className={columnHeader}>
                            <h3 className={columnTitle}>Frontend Ecosystem</h3>
                        </div>
                        <div className={card}>
                            <div className={list}>
                                {frontendStack.map((item) => (
                                    <div key={item.index} className={listItem}>
                                        <span className={listIndex}>{item.index}</span>
                                        <span className={listValue}>{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Backend */}
                    <div className={column}>
                        <div className={columnHeader}>
                            <h3 className={columnTitle}>Backend Services</h3>
                        </div>
                        <div className={card}>
                            <div className={list}>
                                {backendStack.map((item) => (
                                    <div key={item.index} className={listItem}>
                                        <span className={listIndex}>{item.index}</span>
                                        <span className={listValue}>{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
