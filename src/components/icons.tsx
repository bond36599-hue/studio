import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9.5 2.1C5.6 3.4 3 6.9 3 11.2c0 4.4 3.6 8 8 8s8-3.6 8-8c0-4.3-2.6-7.8-6.5-9.1" />
      <path d="M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
      <path d="M12 10v4" />
      <path d="M12 17.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
      <path d="M5 11.2h2" />
      <path d="M17 11.2h2" />
      <path d="M19 14.7l-1.4-1.4" />
      <path d="M6.4 13.3 5 14.7" />
    </svg>
  ),
};
