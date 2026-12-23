import { asset } from '@/lib/asset'

/**
 * Every photo on the site, in one place. Replace a file in public/images to change it everywhere.
 * All photos: Unsplash License (free for commercial use). Credits: README.md → "Photography".
 */
export interface SiteImage {
  src: string
  srcSet?: string
  alt: string
}

export const images = {
  house: {
    src: asset('/images/house-1000.webp'),
    srcSet: `${asset('/images/house-1000.webp')} 1000w, ${asset('/images/house-1920.webp')} 1920w`,
    alt: 'A gray-green craftsman house with a low gabled roof, a deep front porch on brick piers and a downspout at the corner, under a cloudy sky.',
  },
  eave: {
    src: asset('/images/eave-600.webp'),
    srcSet: `${asset('/images/eave-600.webp')} 600w, ${asset('/images/eave-1000.webp')} 1000w`,
    alt: 'Where a brick chimney, a shingle roof and blue lap siding meet, with metal flashing, a short gutter and a downspout.',
  },
} satisfies Record<string, SiteImage>
