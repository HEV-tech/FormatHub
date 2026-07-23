import type { SVGProps } from 'react';

export default function HintIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" {...props}>
            <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M6 4v3M6 8.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}
