import type { SVGProps } from 'react';

export default function BatchIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
            <rect x="1" y="9" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
            <rect x="11" y="9" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M5 9V5a2 2 0 012-2h6a2 2 0 012 2v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}
