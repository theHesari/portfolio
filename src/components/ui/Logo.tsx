interface LogoProps {
  height?: number;
  className?: string;
}

/** The dots-and-pill mark, flat, in the current text color. */
export function Logo({ height = 20, className }: LogoProps) {
  return (
    <svg
      viewBox="176 266 546 366"
      height={height}
      width={(height * 546) / 366}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <circle cx="440" cy="350" r="64" />
      <circle cx="638" cy="350" r="64" />
      <circle cx="638" cy="548" r="64" />
      <rect x="196" y="500" width="330" height="96" rx="48" />
    </svg>
  );
}
