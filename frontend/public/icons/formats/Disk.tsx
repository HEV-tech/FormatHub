import type { SVGProps } from 'react';

export default function Disk(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
        width="22"
        height="18"
        viewBox="0 0 22 18" 
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
        >
            <path
            d="M9 13H9.01M20.946 9.013H1.054M5 13H5.01M1.212 8.577C1.07261 8.85511 1.00002 9.16191 1 9.473V15C1 15.5304 1.21071 16.0391 1.58579 16.4142C1.96086 16.7893 2.46957 17 3 17H19C19.5304 17 20.0391 16.7893 20.4142 16.4142C20.7893 16.0391 21 15.5304 21 15V9.473C21 9.16191 20.9274 8.85511 20.788 8.577L17.55 2.11C17.3844 1.77679 17.1292 1.49637 16.813 1.30028C16.4967 1.10419 16.1321 1.0002 15.76 1H6.24C5.86792 1.0002 5.50326 1.10419 5.18704 1.30028C4.87083 1.49637 4.61558 1.77679 4.45 2.11L1.212 8.577Z"
            stroke="white"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            />
        </svg>
    );
}
