import type { SVGProps } from 'react';

export default function Project(props: SVGProps<SVGSVGElement>) {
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
            d="M1 1H21M7 21L11 19M11 19V16M11 19L15 21M6.5 10L9.65 7.37C9.9 7.16 10.23 7.22 10.4 7.5L11.6 9.5C11.77 9.78 12.1 9.83 12.35 9.63L15.5 7M4.89999 16H17.09C18.99 16 19.99 15 19.99 13.1V1H1.98999V13.1C1.99999 15 2.99999 16 4.89999 16Z"
            stroke="white"
            stroke-width="2"
            stroke-miterlimit="10" 
            stroke-linecap="round"
            stroke-linejoin="round"
            />
        </svg>
    );
}
