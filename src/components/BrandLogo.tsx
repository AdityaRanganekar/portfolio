import { useId } from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
  label?: string;
}

/**
 * Geometric interlocking AR architectural monogram for Aditya Ranganekar.
 */
export function BrandLogo({
  size = 36,
  className = '',
  label = 'Aditya Ranganekar AR monogram',
}: BrandLogoProps) {
  const uid = useId();
  const clipId = `ar-clip-${uid}`;
  const gradId = `ar-grad-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={label}
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M8 2H30L34 6V28L28 34H6L2 30V8L8 2Z" />
        </clipPath>
        <linearGradient id={gradId} x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.72" />
        </linearGradient>
      </defs>

      {/* Chamfered architectural outer frame */}
      <path
        d="M8.5 2.5H29.5L33.5 6.5V27.5L27.5 33.5H6.5L2.5 29.5V8.5L8.5 2.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeOpacity="0.26"
      />

      <g clipPath={`url(#${clipId})`}>
        {/* Precision-cut corner construction facet */}
        <path
          d="M2.5 9L9 2.5H13.5L2.5 13.5V9Z"
          fill="currentColor"
          fillOpacity="0.08"
        />

        {/* Interlocking top lintel tying A apex to R spine */}
        <path
          d="M12.5 10.25H20"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeOpacity="0.32"
        />

        {/* Geometric A */}
        <path
          d="M7.5 26.25L12.5 10.25L17.5 26.25"
          stroke={`url(#${gradId})`}
          strokeWidth="2.15"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M9.6 20.5H15.4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
        />

        {/* Interlocking R */}
        <path
          d="M20 26.25V10.25H24.6C27.2 10.25 28.75 11.75 28.75 14.15C28.75 16.55 27.2 18.05 24.6 18.05H20"
          stroke={`url(#${gradId})`}
          strokeWidth="2.15"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M23.75 18.05L28.75 26.25"
          stroke="currentColor"
          strokeWidth="2.15"
          strokeLinecap="square"
        />
      </g>
    </svg>
  );
}
