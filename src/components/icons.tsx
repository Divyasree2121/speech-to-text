import type { SVGProps } from "react";

export function AudioWaveformIcon(props: SVGProps<SVGSVGElement>) {
  return (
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
      <path d="M2 12h2" />
      <path d="M6 8h2v8H6z" />
      <path d="M10 5h2v14h-2z" />
      <path d="M14 8h2v8h-2z" />
      <path d="M18 10h2v4h-2z" />
      <path d="M22 12h-2" />
    </svg>
  );
}
