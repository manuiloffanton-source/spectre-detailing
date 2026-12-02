interface BrandMarkProps {
  variant?: 'full' | 'compact' | 'monogram';
  tone?: 'light' | 'dark';
  className?: string;
}

export function BrandMark({
  variant = 'full',
  tone = 'light',
  className = '',
}: BrandMarkProps) {
  const primary = tone === 'light' ? '#EEEDE9' : '#080B10';
  const secondary = tone === 'light' ? '#B6BFC8' : '#454B50';

  const monogramSvg = (
    <svg
      width="28"
      height="28"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="brand-monogram"
    >
      <rect x="0.5" y="0.5" width="35" height="35" stroke={secondary} strokeOpacity="0.45" />
      <path d="M9 8H27V12.5H14.5L9 17V8Z" fill={primary} />
      <path d="M9 18.2H22.2L27 14V21.8H14.5L9 26.2V18.2Z" fill={secondary} />
      <path d="M9 28H27V23.8H21.5L16.5 28H9Z" fill={primary} />
    </svg>
  );

  if (variant === 'monogram') {
    return <span className={`brand-mark brand-mark--monogram ${className}`}>{monogramSvg}</span>;
  }

  return (
    <span className={`brand-mark brand-mark--${variant} ${className}`}>
      {monogramSvg}
      <span className="brand-mark__lockup">
        <svg
          height={variant === 'compact' ? '13' : '15'}
          viewBox="0 0 186 18"
          fill="none"
          aria-label="SPECTRE"
          role="img"
        >
          {/* Bespoke architectural wordmark S P E C T R E */}
          <path
            d="M2 13.8C3.5 15.3 5.8 16.1 8.5 16.1C11.9 16.1 14.3 14.5 14.3 12.1C14.3 10.1 13.1 8.9 10.4 8.3L6.6 7.5C4.8 7.1 4.1 6.4 4.1 5.2C4.1 3.7 5.7 2.8 8 2.8C10 2.8 11.7 3.5 13 4.6L14 3.3C12.5 2 10.4 1.3 8 1.3C4.6 1.3 2.3 3 2.3 5.3C2.3 7.3 3.6 8.5 6.3 9.1L10.1 9.9C11.8 10.3 12.5 11 12.5 12.2C12.5 13.8 10.9 14.6 8.5 14.6C6.2 14.6 4.4 13.8 3.1 12.5L2 13.8Z"
            fill={primary}
          />
          <path
            d="M27.8 16H29.6V10.4H34.4C38.1 10.4 40.3 8.6 40.3 5.9C40.3 3.2 38.1 1.5 34.4 1.5H27.8V16ZM29.6 8.9V3H34.2C37 3 38.5 4.1 38.5 5.9C38.5 7.8 37 8.9 34.2 8.9H29.6Z"
            fill={primary}
          />
          <path
            d="M53.5 16H65.2V14.5H55.3V9.3H63.4V7.8H55.3V3H65V1.5H53.5V16Z"
            fill={primary}
          />
          <path
            d="M86.2 16.2C89.2 16.2 91.5 15 93 13.1L91.7 12C90.4 13.6 88.6 14.6 86.2 14.6C82.4 14.6 79.8 12.2 79.8 8.8C79.8 5.4 82.4 3 86.2 3C88.5 3 90.3 3.9 91.6 5.5L92.9 4.4C91.4 2.5 89.2 1.4 86.2 1.4C81.3 1.4 77.9 4.5 77.9 8.8C77.9 13.1 81.3 16.2 86.2 16.2Z"
            fill={primary}
          />
          <path
            d="M111.1 16H112.9V3H119.5V1.5H104.5V3H111.1V16Z"
            fill={primary}
          />
          <path
            d="M132.4 16H134.2V10.3H139.2L143.4 16H145.6L141.1 10C143.7 9.4 145.2 7.8 145.2 5.7C145.2 3.1 143 1.5 139.3 1.5H132.4V16ZM134.2 8.8V3H139.1C141.9 3 143.4 4 143.4 5.8C143.4 7.7 141.9 8.8 139.1 8.8H134.2Z"
            fill={primary}
          />
          <path
            d="M159.3 16H171V14.5H161.1V9.3H169.2V7.8H161.1V3H170.8V1.5H159.3V16Z"
            fill={primary}
          />
          {/* Subtle architectural precision dot */}
          <rect x="180" y="13.5" width="2.5" height="2.5" fill={secondary} />
        </svg>
        {variant === 'full' && (
          <span
            className="brand-mark__sub"
            style={{ color: secondary }}
          >
            AUTOMOTIVE ATELIER
          </span>
        )}
      </span>
    </span>
  );
}
