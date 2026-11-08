/** Placeholder "B" mark. Swap this SVG for the real logo when it is ready. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" rx="18" fill="#1d4a3b" />
      <path
        d="M24 18v28M24 18h10a7 7 0 0 1 0 14H24m0 0h12a7 7 0 0 1 0 14H24"
        fill="none"
        stroke="#e5f2a6"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
