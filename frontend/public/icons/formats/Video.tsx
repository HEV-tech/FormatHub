import type { SVGProps } from 'react';

export default function Video(props: SVGProps<SVGSVGElement>) {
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
            d="M1.52002 6.11035H20.48M7.52002 1.11035V5.97035M14.48 1.11035V5.52035M21 14V8C21 3 19 1 14 1H8C3 1 1 3 1 8V14C1 19 3 21 8 21H14C19 21 21 19 21 14ZM8.75 12.2501C8.75 10.7101 9.84 10.0801 11.17 10.8501L13.25 12.0501C14.58 12.8201 14.58 14.0801 13.25 14.8501L11.17 16.0501C9.84 16.8201 8.75 16.1901 8.75 14.6501V12.2501Z"
            stroke="currentColor"
            stroke-width="2"
            stroke-miterlimit="10"
            stroke-linecap="round"
            stroke-linejoin="round"
            />
        </svg>

    );
}
