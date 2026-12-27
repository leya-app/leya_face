export default function manifest() {
  return {
    id: '/',
    name: 'FACEtetica – йога за лице',
    short_name: 'FACEtetica',
    description: 'Кратки тренировки и масажи за лицето с гласов треньор. Камерата следи движението направо на телефона ти.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#17141C',
    theme_color: '#17141C',
    lang: 'bg',
    dir: 'ltr',
    categories: ['health', 'lifestyle', 'fitness'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
