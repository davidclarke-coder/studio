import type { SVGProps } from "react";

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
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
        <path d="M12.522 6.495a5.952 5.952 0 0 1-5.952-5.952V0h3.968v6.495a1.984 1.984 0 0 0 1.984 1.984h6.944v3.968h-6.944a5.952 5.952 0 0 1-5.952-5.952z" />
        <path d="M12.522 12.447v7.936a1.587 1.587 0 0 1-1.587 1.587h-3.175a1.587 1.587 0 0 1-1.587-1.587v-7.936" />
      </svg>
    );
  }
