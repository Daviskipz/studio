import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22c-4 0-6.5-2.5-8-6-2-4.5 1-11 6-13 4-1.5 8 2 10 6 2.5 4-1 10-6 13Z" />
      <path d="M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
      <path d="M12 22a10 10 0 0 0 10-10h-4" />
    </svg>
  );
}
