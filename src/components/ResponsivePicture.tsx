import type { CSSProperties } from 'react';

interface ResponsivePictureProps {
  id: string;
  mobileId?: string;
  alt: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  widths?: number[];
  mobileWidths?: number[];
  style?: CSSProperties;
  imgStyle?: CSSProperties;
}

const DEFAULT_WIDTHS = [640, 1280, 1920];
const DEFAULT_MOBILE_WIDTHS = [480, 960];

const MEDIA_BASE = `${import.meta.env.BASE_URL}media`;

function buildSrcSet(id: string, widths: number[], ext: 'avif' | 'webp' | 'jpg') {
  return widths.map((w) => `${MEDIA_BASE}/${id}-${w}w.${ext} ${w}w`).join(', ');
}

export function ResponsivePicture({
  id,
  mobileId,
  alt,
  sizes = '100vw',
  className = '',
  imgClassName = '',
  priority = false,
  widths = DEFAULT_WIDTHS,
  mobileWidths = DEFAULT_MOBILE_WIDTHS,
  style,
  imgStyle,
}: ResponsivePictureProps) {
  const fallbackWidth = widths[widths.length - 1];

  return (
    <picture className={className} style={style}>
      {mobileId && (
        <>
          <source
            media="(max-width: 767px)"
            type="image/avif"
            srcSet={buildSrcSet(mobileId, mobileWidths, 'avif')}
            sizes="100vw"
          />
          <source
            media="(max-width: 767px)"
            type="image/webp"
            srcSet={buildSrcSet(mobileId, mobileWidths, 'webp')}
            sizes="100vw"
          />
          <source
            media="(max-width: 767px)"
            type="image/jpeg"
            srcSet={buildSrcSet(mobileId, mobileWidths, 'jpg')}
            sizes="100vw"
          />
        </>
      )}
      <source
        type="image/avif"
        srcSet={buildSrcSet(id, widths, 'avif')}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={buildSrcSet(id, widths, 'webp')}
        sizes={sizes}
      />
      <img
        src={`${MEDIA_BASE}/${id}-${fallbackWidth}w.jpg`}
        srcSet={buildSrcSet(id, widths, 'jpg')}
        sizes={sizes}
        alt={alt}
        className={imgClassName}
        style={imgStyle}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </picture>
  );
}
