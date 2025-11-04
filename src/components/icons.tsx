import type { SVGProps } from "react";

export function CricketBatIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m10.5 5.5 8 8" />
      <path d="M13 8c2.5-2.5 7.5-2.5 10 0" />
      <path d="M8 13c-2.5 2.5-2.5 7.5 0 10" />
      <path d="M19 13.5c-2.5-2-5.5-2.5-8-2.5s-5.5.5-8 2.5" />
    </svg>
  );
}

export function CricketBallIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a10 10 0 0 0-10 10" strokeDasharray="4 4" />
      <path d="M22 12a10 10 0 0 0-10-10" strokeDasharray="4 4" />
    </svg>
  );
}
