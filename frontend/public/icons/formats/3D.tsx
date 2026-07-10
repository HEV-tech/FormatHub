import type { SVGProps } from 'react';

export default function (props: SVGProps<SVGSVGElement>) {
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
            d="M5.69995 8.25977L10.9999 11.3298L16.2599 8.27976M11 16.7703V11.3203M8 21H14C19 21 21 19 21 14V8C21 3 19 1 14 1H8C3 1 1 3 1 8V14C1 19 3 21 8 21ZM9.76 5.28986L6.56 7.06986C5.84 7.46986 5.23999 8.47985 5.23999 9.3099V12.6999C5.23999 13.5299 5.83 14.5399 6.56 14.9399L9.76 16.7199C10.44 17.0999 11.56 17.0999 12.25 16.7199L15.45 14.9399C16.17 14.5399 16.77 13.5299 16.77 12.6999V9.2999C16.77 8.46986 16.18 7.45985 15.45 7.05985L12.25 5.27985C11.56 4.89985 10.44 4.89986 9.76 5.28986Z"
            stroke="white"
            stroke-width="2" 
            stroke-linecap="round"
            stroke-linejoin="round"
            />
        </svg>
    );
}
