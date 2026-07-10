import type { SVGProps } from 'react';

export default function EBooks(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
        width="20"
        height="22"
        viewBox="0 0 20 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
        >
            <path
            d="M1 17V6C1 2 2.05882 1 6.29412 1H13.7059C17.9412 1 19 2 19 6V16C19 16.14 19 16.28 18.9894 16.42M6 6H14M6 9.5H10M4.01765 14H19V17.5C19 19.43 17.3376 21 15.2941 21H4.70588C2.66235 21 1 19.43 1 17.5V16.85C1 15.28 2.35529 14 4.01765 14Z"
            stroke="white"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            />
        </svg>
    );
}
