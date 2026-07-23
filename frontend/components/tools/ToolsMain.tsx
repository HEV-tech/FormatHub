'use client';

import type { ReactNode, SVGProps } from 'react';
import ToolActionStrip from './ToolActionStrip';
import {
    IconCompress,
    IconVector,
    IconColor,
    IconUpscale,
    IconHint,
} from './ToolIcons';
import classes from './ToolsMain.module.css';

interface ToolItem {
    id: string;
    icon: ReactNode;
    title: string;
    description: string;
    primary: boolean;
}

const tools: ToolItem[] = [
    {
        id: 'image-compressor',
        icon: <IconCompress width={24} height={24} stroke="currentColor" />,
        title: 'Advanced Image Compressor',
        description:
            'Lossless & lossy optimization with neural-network-guided artifact reduction. Supports .AVIF, .WEBP, .HEIC, .RAW.',
        primary: true,
    },
    {
        id: 'vector-engine',
        icon: <IconVector width={24} height={24} stroke="currentColor" />,
        title: 'Vector Engine Pro',
        description:
            'Raster-to-Vector (SVG) conversion with path simplification and precision control. SVG code cleaning and optimization.',
        primary: false,
    },
    {
        id: 'color-space',
        icon: <IconColor width={24} height={24} stroke="currentColor" />,
        title: 'Color Space Transform',
        description:
            'Precise CMYK to sRGB / Display P3 conversions. Bulk ICC profile injection and gamut mapping for professional print.',
        primary: false,
    },
    {
        id: 'upscaler',
        icon: <IconUpscale width={24} height={24} stroke="currentColor" />,
        title: 'Intelligent Upscaler',
        description:
            'AI-powered 4x resolution enhancement. Specialized models for photography, digital art, and retro gaming sprites.',
        primary: false,
    },
];

const hints = [
    'JPG → WebP for speed',
    'SVG minification active',
    'Bulk export enabled',
    'Color profile embedding',
];

export default function ToolsMain() {
    const {
        main,
        hintsBar,
        hintIcon,
        hintLabel,
        hintsList,
        hintChip,
        emptyState,
        emptyIcon,
        emptyTitle,
        emptySubtitle,
    } = classes;

    return (
        <div className={main}>
            {/* Smart Hints */}
            <div className={hintsBar}>
                <IconHint className={hintIcon} />
                <span className={hintLabel}>HINTS:</span>
                <div className={hintsList}>
                    {hints.map((hint) => (
                        <span key={hint} className={hintChip}>
                            {hint}
                        </span>
                    ))}
                </div>
            </div>

            {/* Action Strips */}
            {tools.map((tool) => (
                <ToolActionStrip
                    key={tool.id}
                    icon={tool.icon}
                    title={tool.title}
                    description={tool.description}
                    primary={tool.primary}
                />
            ))}

            {/* Empty State */}
            <div className={emptyState}>
                <div className={emptyIcon}>
                    <svg width="36" height="8" viewBox="0 0 36 8" fill="none">
                        <rect width="36" height="8" rx="4" fill="currentColor" />
                    </svg>
                </div>
                <h3 className={emptyTitle}>More tools being calibrated...</h3>
                <p className={emptySubtitle}>
                    Custom community tools available in the plugin marketplace.
                </p>
            </div>
        </div>
    );
}
