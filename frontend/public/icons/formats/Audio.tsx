import type { SVGProps } from 'react';

export default function Audio(props: SVGProps<SVGSVGElement>) {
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
            d="M9.46563 17.0052C9.46563 19.2113 7.5705 20.9998 5.2328 20.9998C2.89509 20.9998 1 19.2113 1 17.0052C1 14.7991 2.89509 13.0107 5.2328 13.0107C7.5705 13.0107 9.46563 14.7991 9.46563 17.0052ZM9.46563 17.0052V3.02433M12.2593 1.1374L16.9365 2.60539C18.0688 2.9649 19 4.17325 19 5.3017V6.47011C19 7.99802 17.7513 8.84686 16.2169 8.36751L11.5397 6.89952C10.4074 6.54001 9.47621 5.33166 9.47621 4.20321V3.02482C9.46563 1.50689 10.7249 0.648067 12.2593 1.1374Z"
            stroke="white"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            />
        </svg>
    );
}
