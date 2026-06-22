
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import withPWA from '@ducanh2912/next-pwa';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'i.ibb.co', pathname: '/**' },
      { protocol: 'https', hostname: 'assets.appsmith.com', pathname: '/**' },
      { protocol: 'https', hostname: 'via.placeholder.com', pathname: '/**' },
      { protocol: 'https', hostname: '*.supabase.co', pathname: '/**' },
      { protocol: 'https', hostname: '*.alicdn.com', pathname: '/**' },
      { protocol: 'https', hostname: '*.aliexpress-media.com', pathname: '/**' },
      { protocol: 'https', hostname: 'ae01.alicxn.com', pathname: '/**' },
      { protocol: 'https', hostname: '*.kwcdn.com', pathname: '/**' },
      { protocol: 'https', hostname: '*.amazon.com', pathname: '/**' },
      { protocol: 'https', hostname: 'm.media-amazon.com', pathname: '/**' },
      { protocol: 'https', hostname: 'karseell.shop', pathname: '/**' },
      { protocol: 'https', hostname: 'www.karseell.com', pathname: '/**' },
      { protocol: 'https', hostname: 'www.rrbeautyproducts.com', pathname: '/**' },
      { protocol: 'https', hostname: 'img.lazcdn.com', pathname: '/**' },
      { protocol: 'https', hostname: 'my-test-11.slatic.net', pathname: '/**' },
      { protocol: 'https', hostname: 'down-sg.img.susercontent.com', pathname: '/**' },
      { protocol: 'https', hostname: 'img.myshopline.com', pathname: '/**' },
      { protocol: 'https', hostname: 'ouhoe.co', pathname: '/**' },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};

// ✅ Proper fix: move skipWaiting inside workbox
export default withPWA({
  dest: 'public',
  register: true,
  disable: process.env.NODE_ENV === 'development',
  workbox: {
    skipWaiting: true,
  },
})(withNextIntl(nextConfig));