import type { SVGProps } from 'react';

type IconComponent = (props: SVGProps<SVGSVGElement>) => JSX.Element;

export const IconImage: IconComponent = (props) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
        <rect x="1" y="3" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="7" cy="8" r="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M1 14l5-4 3 3 4-3 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const IconVideo: IconComponent = (props) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
        <rect x="1" y="4" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M13 9l5-3v8l-5-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const IconPdf: IconComponent = (props) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
        <path d="M3 2h9l5 5v11a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 2v5h5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M6 12h8M6 15h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
);

export const IconArchive: IconComponent = (props) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
        <rect x="2" y="2" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M2 7h16M6 2v5M14 2v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7 11h6M7 14h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
);

export const IconCode: IconComponent = (props) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
        <path d="M6 7L2 10l4 3M14 7l4 3-4 3M11 4L9 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export const IconOcr: IconComponent = (props) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
        <rect x="3" y="3" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M7 8h6M7 11h6M7 14h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="15" cy="15" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M17 17l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
);

export const IconBatch: IconComponent = (props) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
        <rect x="1" y="9" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="11" y="9" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M5 9V5a2 2 0 012-2h6a2 2 0 012 2v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
);

export const IconCompress: IconComponent = (props) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M3 16l6-6M21 8l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
    </svg>
);

export const IconVector: IconComponent = (props) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
        <path d="M12 4L4 20h16L12 4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
);

export const IconColor: IconComponent = (props) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 3a6 6 0 000 12 4 4 0 014-4 6 6 0 00-4-8" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
);

export const IconUpscale: IconComponent = (props) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
        <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 8h8v8M8 16L16 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 4v3M20 12h-3M4 12h3M12 20v-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
    </svg>
);

export const IconHint: IconComponent = (props) => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" {...props}>
        <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M6 4v3M6 8.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
);
