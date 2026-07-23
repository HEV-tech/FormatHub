import type { SVGProps } from 'react';

export default function ErrorIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            width="17"
            height="17"
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <path
                d="M8.5 5.5V9.25M8.49588 11.5H8.50262M8.5 16C12.625 16 16 12.625 16 8.5C16 4.375 12.625 1 8.5 1C4.375 1 1 4.375 1 8.5C1 12.625 4.375 16 8.5 16Z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
