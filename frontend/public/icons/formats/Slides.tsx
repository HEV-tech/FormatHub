import type { SVGProps } from 'react';

export default function Slides(props: SVGProps<SVGSVGElement>) {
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
            d="M19.5707 13.4731C18.6114 18.2513 14.031 21.7187 8.82137 20.8725C4.91159 20.243 1.76519 17.0954 1.1256 13.1842C0.289998 7.99326 3.73556 3.41123 8.49126 2.44116M17.8375 10.6862C20.5197 10.6862 21.6339 9.65417 20.6435 6.26925C19.973 3.98856 18.0129 2.02778 15.7331 1.35699C12.3494 0.366278 11.3178 1.48083 11.3178 4.164V7.13612C11.3178 9.65417 12.3494 10.6862 14.4126 10.6862H17.8375Z"
            stroke="white"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            />
        </svg>
    );
}
