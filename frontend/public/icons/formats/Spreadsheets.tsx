import type { SVGProps } from 'react';

export default function Spredsheets(props: SVGProps<SVGSVGElement>) {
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
            d="M12.5 3.5V5.5C12.5 6.6 13.4 7.5 14.5 7.5H16.5M11.5 12.5H14M11.5 16H14M6 16H8.5M6 12.5H8.5M19 6V16C19 19 17.5 21 14 21H6C2.5 21 1 19 1 16V6C1 3 2.5 1 6 1H14C17.5 1 19 3 19 6Z"
            stroke="white"
            stroke-width="2"
            stroke-miterlimit="10"
            stroke-linecap="round"
            stroke-linejoin="round"
            />
        </svg>
    );
}
