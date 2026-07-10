import type { SVGProps } from 'react';

export default function Subtitles(props: SVGProps<SVGSVGElement>) {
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
            d="M16.5 16.0801H14.65M11.97 16.0801H5.5M16.5 12.3203H10.97M8.27 12.3203H5.5M8 21H14C19 21 21 19 21 14V8C21 3 19 1 14 1H8C3 1 1 3 1 8V14C1 19 3 21 8 21Z"
            stroke="white"
            stroke-width="2" 
            stroke-linecap="round"
            stroke-linejoin="round"
            />
        </svg>
    );
}
