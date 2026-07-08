import type { SVGProps } from 'react';

export default function PolygonMatic(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="18"
      viewBox="0 0 20 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M10 5.2V3.6L5.5 1L1 3.6V8.80002L5.5 11.4L14.5 6.19922L19 8.79922V13.9992L14.5 16.5992L10 13.9992V12.2992"
        stroke="white"
        stroke-width="2"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
