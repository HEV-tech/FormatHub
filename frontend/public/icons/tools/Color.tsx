import type { SVGProps } from 'react';

export default function ColorIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 3a6 6 0 000 12 4 4 0 014-4 6 6 0 00-4-8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    );
}
