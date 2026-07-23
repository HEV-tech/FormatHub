'use client';

import classes from './RiskTable.module.css';

const risks = [
    {
        risk: 'Data Leakage',
        mitigation: 'Isolation of server-side processes via ephemeral containers.',
    },
    {
        risk: 'Latent Failures',
        mitigation: 'Robust WebSocket retry logic with exponential backoff.',
    },
    {
        risk: 'Scalability Bottleneck',
        mitigation: 'Edge computing deployments for distributed file ingestion.',
    },
];

export default function RiskTable() {
    const {
        section,
        container,
        badge,
        table,
        tableHeader,
        headerText,
        tableBody,
        tableRow,
        cell,
        cellNarrow,
        cellText,
    } = classes;

    return (
        <section className={section}>
            <div className={container}>
                <p className={badge}>06 / RISK ARCHITECTURE</p>
                <div className={table}>
                    <div className={tableHeader}>
                        <div className={`${cell} ${cellNarrow}`}>
                            <p className={headerText}>Risk</p>
                        </div>
                        <div className={cell}>
                            <p className={headerText}>Mitigation</p>
                        </div>
                    </div>
                    <div className={tableBody}>
                        {risks.map((item, idx) => (
                            <div key={idx} className={tableRow}>
                                <div className={`${cell} ${cellNarrow}`}>
                                    <p className={cellText}>{item.risk}</p>
                                </div>
                                <div className={cell}>
                                    <p className={cellText}>{item.mitigation}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
