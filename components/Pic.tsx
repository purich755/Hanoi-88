import { photos, type PhotoKey } from '@/lib/photos';
import { asset } from '@/lib/base';

type Props = {
  k: PhotoKey;
  sizes: string;
  alt?: string;
  eager?: boolean;
  className?: string;
  imgClassName?: string;
};

export const srcset = (k: PhotoKey, ext: 'avif' | 'webp') =>
  photos[k].widths.map((w) => `${asset(`/photos/${k}-${w}.${ext}`)} ${w}w`).join(', ');

export const largest = (k: PhotoKey) => {
  const ws = photos[k].widths;
  return asset(`/photos/${k}-${ws[ws.length - 1]}.webp`);
};

export default function Pic({ k, sizes, alt, eager, className, imgClassName }: Props) {
  const p = photos[k];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcset(k, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(k, 'webp')} sizes={sizes} />
      <img
        className={imgClassName}
        src={largest(k)}
        width={p.w}
        height={p.h}
        alt={alt ?? p.alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        draggable={false}
      />
    </picture>
  );
}
