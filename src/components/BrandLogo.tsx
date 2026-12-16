import { useId } from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
  label?: string;
}

/**
 * Geometric architectural node-bridge crest representing Aditya Manoj Ranganekar.
 * Mirrored verbatim in public/favicon.svg.
 */
export function BrandLogo({
  size = 24,
  className = '',
  label = 'Aditya Manoj Ranganekar monogram',
}: BrandLogoProps) {
  const uid = useId();
  const frameClipId = `brand-clip-${uid}`;
  const strutGradId = `brand-grad-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={label}
    >
      <defs>
        <clipPath id={frameClipId}>
          <rect x="2" y="2" width="20" height="20" rx="5" />
        </clipPath>
        <linearGradient id={strutGradId} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.68" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.28"
      />
      <g clipPath={`url(#${frameClipId})`}>
        <path
          d="M6.5 18L12 6L17.5 18"
          stroke={`url(#${strutGradId})`}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.75 13.75H15.25"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="12" cy="6" r="1.5" fill="currentColor" />
      </g>
    </svg>
  );
}
