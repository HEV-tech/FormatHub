import type { SVGProps } from 'react';

export default function Image(props: SVGProps<SVGSVGElement>) {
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
            d="M1.67004 17.9496L6.60004 14.6396C7.39004 14.1096 8.53004 14.1696 9.24 14.7796L9.57 15.0696C10.35 15.7396 11.61 15.7396 12.39 15.0696L16.55 11.4996C17.33 10.8296 18.59 10.8296 19.37 11.4996L21 12.8996M8 21H14C19 21 21 19 21 14V8C21 3 19 1 14 1H8C3 1 1 3 1 8V14C1 19 3 21 8 21ZM8 9C9.1046 9 10 8.10457 10 7C10 5.89543 9.1046 5 8 5C6.89543 5 6 5.89543 6 7C6 8.10457 6.89543 9 8 9Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            />
        </svg>
    );
}
