import type { SVGProps } from 'react';

export default function Home(props: SVGProps<SVGSVGElement>) {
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
            d="M11.0017 17.1176V14.0605M9.07203 1.64837L2.14308 7.30408C1.3632 7.93589 0.863276 9.27078 1.03325 10.2694L2.36305 18.3811C2.60302 19.8281 3.96281 21 5.4026 21H16.6009C18.0307 21 19.4005 19.8179 19.6404 18.3811L20.9702 10.2694C21.1302 9.27078 20.6303 7.93589 19.8604 7.30408L12.9314 1.65856C11.8616 0.782185 10.1319 0.782185 9.07203 1.64837Z"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            />
        </svg>
    );
}
