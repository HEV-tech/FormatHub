'use client';

import type { ReactNode } from 'react';
import classes from './ToolActionStrip.module.css';

interface ToolActionStripProps {
    icon: ReactNode;
    title: string;
    description: string;
    primary?: boolean;
}

export default function ToolActionStrip({
    icon,
    title,
    description,
    primary = false,
}: ToolActionStripProps) {
    const {
        strip,
        stripLeft,
        iconBox,
        iconPlaceholder,
        textBlock,
        toolTitle,
        toolDesc,
        stripRight,
        launchBtn,
        launchBtnPrimary,
        launchBtnOutline,
    } = classes;

    return (
        <div className={strip}>
            <div className={stripLeft}>
                <div className={iconBox}>
                    <span className={iconPlaceholder}>{icon}</span>
                </div>
                <div className={textBlock}>
                    <h3 className={toolTitle}>{title}</h3>
                    <p className={toolDesc}>{description}</p>
                </div>
            </div>
            <div className={stripRight}>
                <button
                    className={`${launchBtn} ${
                        primary ? launchBtnPrimary : launchBtnOutline
                    }`}
                    type="button"
                >
                    Launch Tool
                </button>
            </div>
        </div>
    );
}
