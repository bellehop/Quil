import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import withPWA from '@ducanh2912/next-pwa';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Your existing trusted domains
      { protocol: 'https', hostname: 'i.ibb.co', pathname: '/**' },
      { protocol: 'https', hostname: 'assets.appsmith.com', pathname: '/**' },
      { protocol: 'https', hostname: 'via.placeholder.com', pathname: '/**' },
      { protocol: 'https', hostname: '*.supabase.co', pathname: '/**' },

      // AliExpress / Alibaba CDN (wildcard covers all subdomains)
      { protocol: 'https', hostname: '*.alicdn.com', pathname: '/**' },
      { protocol: 'https', hostname: '*.aliexpress-media.com', pathname: '/**' },
      { protocol: 'https', hostname: 'ae01.alicxn.com', pathname: '/**' }, // specific typo domain

      // Kwcdn (Korean CDN)
      { protocol: 'https', hostname: '*.kwcdn.com', pathname: '/**' },

      // Amazon
      { protocol: 'https', hostname: '*.amazon.com', pathname: '/**' },
      { protocol: 'https', hostname: 'm.media-amazon.com', pathname: '/**' },

      // Other specific domains from your list
      { protocol: 'https', hostname: 'karseell.shop', pathname: '/**' },
      { protocol: 'https', hostname: 'www.karseell.com', pathname: '/**' },
      { protocol: 'https', hostname: 'www.rrbeautyproducts.com', pathname: '/**' },
      { protocol: 'https', hostname: 'img.lazcdn.com', pathname: '/**' },
      { protocol: 'https', hostname: 'my-test-11.slatic.net', pathname: '/**' },
      { protocol: 'https', hostname: 'down-sg.img.susercontent.com', pathname: '/**' },
      { protocol: 'https', hostname: 'img.myshopline.com', pathname: '/**' },

      // Add ouhoe.co
      { protocol: 'https', hostname: 'ouhoe.co', pathname: '/**' },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};

export default withPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
})(withNextIntl(nextConfig));