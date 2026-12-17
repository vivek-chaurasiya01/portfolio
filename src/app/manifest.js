export default function manifest() {
  return {
    name: 'Vivek Chaurasiya | MERN Stack & Flutter Developer',
    short_name: 'Vivek Dev',
    description:
      'Official portfolio of Vivek Chaurasiya — MERN Stack, Next.js, Node.js, and Flutter Developer.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: '#fcfefd',
    theme_color: '#059669',
    categories: ['portfolio', 'technology', 'developer'],
    icons: [
      {
        src: '/pwa-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/pwa-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/pwa-maskable-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
