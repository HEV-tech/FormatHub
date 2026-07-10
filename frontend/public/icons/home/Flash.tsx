import type { SVGProps } from 'react';

export default function Flash(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="17"
      height="22"
      viewBox="0 0 17 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M2.37147 12.2811H5.46147V19.4811C5.46147 21.1611 6.37149 21.5011 7.48149 20.2411L15.0515 11.6411C15.9815 10.5911 15.5915 9.72115 14.1815 9.72115H11.0915V2.52112C11.0915 0.841118 10.1815 0.501118 9.07149 1.76112L1.50147 10.3611C0.581474 11.4211 0.971474 12.2811 2.37147 12.2811Z"
        stroke="white"
        stroke-width="2"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
