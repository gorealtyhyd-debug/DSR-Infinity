import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return { name: 'DSR Infinity Kondapur', short_name: 'DSR Infinity', start_url: '/', display: 'standalone', background_color: '#F6F3E8', theme_color: '#340D1A', icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }] };
}
