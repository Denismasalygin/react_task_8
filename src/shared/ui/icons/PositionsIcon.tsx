import type { SVGProps } from "react";

export default function PositionsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M10 4H14C15.1 4 16 4.9 16 6V7H20C21.1 7 22 7.9 22 9V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V9C2 7.9 2.9 7 4 7H8V6C8 4.9 8.9 4 10 4ZM10 6V7H14V6H10ZM4 9V18H20V9H4ZM11 11H13V13H11V11Z" />
    </svg>
  );
}
