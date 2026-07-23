'use client';

import classes from './RoadmapSection.module.css';

interface RoadmapItem {
    side: 'left' | 'right';
    tag: string;
    title: string;
    subtitle: string;
    active: boolean;
}

const roadmapItems: RoadmapItem[] = [
    {
        side: 'left',
        tag: 'PHASE 01',
        title: 'Architecture Design',
        subtitle: 'Defining local-first schemas and WebSocket handshake protocols',
        active: true,
    },
    {
        side: 'right',
        tag: 'PHASE 02',
        title: 'Core Engine v1.0',
        subtitle: 'Integrating Sharp and FFmpeg WASM modules for basic conversions',
        active: false,
    },
    {
        side: 'left',
        tag: 'PHASE 03',
        title: 'UI/UX Prototype',
        subtitle: 'Developing the &ldquo;Technical Prism&rdquo; aesthetic and glassmorphic shell',
        active: false,
    },
    {
        side: 'right',
        tag: 'PHASE 05',
        title: 'Global Launch',
        subtitle: 'Public release of the web-based technical suite',
        active: false,
    },
    {
        side: 'left',
        tag: 'PHASE 06',
        title: 'Ecosystem Expansion',
        subtitle: 'Plugins for VS Code, Figma, and Raycast integration',
        active: false,
    },
];

export default function RoadmapSection() {
    const {
        section,
        container,
        headerBlock,
        badge,
        sectionTitle,
        timeline,
        timelineLine,
        itemRow,
        itemLeft,
        itemRight,
        itemRightAlt,
        itemLeftAlt,
        tagChip,
        tagChipActive,
        tagChipDim,
        itemTitle,
        itemSubtitle,
        rightAlign,
        dotActive,
        dotInactive,
    } = classes;

    return (
        <section className={section}>
            <div className={container}>
                <div className={headerBlock}>
                    <p className={badge}>05 / DEVELOPMENT LIFECYCLE</p>
                    <h2 className={sectionTitle}>The 17-Stage Roadmap</h2>
                </div>
                <div className={timeline}>
                    <div className={timelineLine} />

                    {roadmapItems.map((item, idx) => (
                        <div key={idx} className={itemRow}>
                            {item.side === 'left' ? (
                                <>
                                    {/* Left side: tag */}
                                    <div className={itemLeft}>
                                        <div
                                            className={`${tagChip} ${
                                                item.active ? tagChipActive : ''
                                            }`}
                                        >
                                            {item.tag}
                                        </div>
                                    </div>
                                    {/* Right side: content */}
                                    <div className={itemRight}>
                                        <p className={itemTitle}>{item.title}</p>
                                        <p className={itemSubtitle}>{item.subtitle}</p>
                                    </div>
                                    {/* Dot */}
                                    <div
                                        className={
                                            item.active ? dotActive : dotInactive
                                        }
                                    />
                                </>
                            ) : (
                                <>
                                    {/* Left side: content (right-aligned) */}
                                    <div className={`${itemRightAlt} ${rightAlign}`}>
                                        <p className={`${itemTitle} ${rightAlign}`}>
                                            {item.title}
                                        </p>
                                        <p className={`${itemSubtitle} ${rightAlign}`}>
                                            {item.subtitle}
                                        </p>
                                    </div>
                                    {/* Right side: tag */}
                                    <div className={itemLeftAlt}>
                                        <div
                                            className={`${tagChip} ${
                                                item.active ? tagChipActive : tagChipDim
                                            }`}
                                        >
                                            {item.tag}
                                        </div>
                                    </div>
                                    {/* Dot */}
                                    <div
                                        className={
                                            item.active ? dotActive : dotInactive
                                        }
                                    />
                                </>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
