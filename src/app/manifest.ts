import type { MetadataRoute } from 'next';

// Web app manifest: the name and icons Android uses for "Add to Home screen".
// Icons live in public/icons/ (192 and 512 are the sizes Android asks for).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '8webcom.com — Web Development Company in Ahmedabad',
    short_name: '8webcom',
    description: 'Web development, web portal, digital marketing & CRM company in Ahmedabad.',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#0799B3',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
