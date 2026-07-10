import type { SVGProps } from 'react';

export default function Info(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
        >
            <path 
            d="M11 15L11 10M11.0055 7L10.9965 7M11 0.999999C5.5 0.999999 1 5.5 1 11C1 16.5 5.5 21 11 21C16.5 21 21 16.5 21 11C21 5.5 16.5 1 11 0.999999Z"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            />
        </svg>
    );
}
