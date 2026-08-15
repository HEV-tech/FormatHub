const createNextIntlPlugin = require('next-intl/plugin');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3001',
      },
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  turbopack: {},
};

// next-intl v4.13: apply via wrapper. The request config lives at the default
// location ./i18n/request.ts (auto-detected), so no path argument is needed.
// NOTE: Next.js 16 removed the `plugins` key, hence the wrapper form.
module.exports = createNextIntlPlugin()(nextConfig);
