import Image from 'next/image';

// Pre-sized WebP sources in public/img; next/image serves AVIF/WebP at the right width.
const SIZES: Record<string, [number, number, string]> = {
  'homepage-hero': [1120, 1399, '/img/homepage-hero-1120.webp'],
};

type Props = { name: string; alt: string; sizes: string; eager?: boolean; className?: string };

export function Photo({ name, alt, sizes, eager = false, className }: Props) {
  const [width, height, src] = SIZES[name] ?? [1280, 853, `/img/${name}-1280.webp`];
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
    />
  );
}
