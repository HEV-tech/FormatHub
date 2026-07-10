import type { SVGProps } from 'react';

export default function Convert(props: SVGProps<SVGSVGElement>) {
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
            d="M21 14C21 17.87 17.87 21 14 21L15.05 19.25M1 8C1 4.13 4.13 1 8 1L6.95 2.75M10 15.15V17.85C10 20.1 9.1 21 6.85 21H4.15C1.9 21 1 20.1 1 17.85V15.15C1 12.9 1.9 12 4.15 12H6.85C9.1 12 10 12.9 10 15.15ZM16.5 10C18.9853 10 21 7.98528 21 5.5C21 3.01472 18.9853 1 16.5 1C14.0147 1 12 3.01472 12 5.5C12 7.98528 14.0147 10 16.5 10Z"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            />
        </svg>
    );
}
