import type { SVGProps } from 'react';

export default function Html(props: SVGProps<SVGSVGElement>) {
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
            d="M14.2377 5.80679H5.74946L6.15366 10.2123H13.8335L13.2272 15.2186L9.79144 16.2198L6.15366 15.2186V13.2161M2.01051 1H17.9766C18.5829 1 19.0881 1.50063 18.9871 2.10138L17.1681 18.3217C17.1681 18.7222 16.865 19.0225 16.4608 19.2228L10.2967 20.9249C10.0946 21.025 9.89249 21.025 9.79144 20.9249L3.62732 19.2228C3.22312 19.1227 2.91996 18.8223 2.91996 18.3217L1 2.10138C1 1.50063 1.4042 1 2.01051 1Z"
            stroke="white"
            stroke-width="2" 
            stroke-miterlimit="10"
            stroke-linecap="round"
            stroke-linejoin="round"
            />
        </svg>
    );
}
