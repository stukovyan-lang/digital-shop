import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  outputFileTracingIncludes: {
    '/**/opengraph-image': ['./src/assets/fonts/**'],
  },
  // Удалённые товары, гайды и переименованная категория: постоянный редирект (308)
  async redirects() {
    const gone = [
      '/product/steam-topup',
      '/product/steam-region',
      '/product/google-ai',
      '/product/ps-plus-turkey',
      '/product/xbox',
      '/guides/kak-popolnit-steam-iz-belarusi',
      '/guides/kak-smenit-region-steam',
    ];
    return [
      ...gone.map((source) => ({ source, destination: '/', permanent: true })),
      { source: '/catalog/games', destination: '/catalog/discord', permanent: true },
    ];
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
