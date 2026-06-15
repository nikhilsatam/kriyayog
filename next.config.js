/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // remotePatterns: [
    //   { protocol: 'https', hostname: 'images.unsplash.com' },
    //   { protocol: 'https', hostname: 'plus.unsplash.com' },
    //   { protocol: 'https', hostname: 'customer-assets.emergentagent.com' }
    // ]
    unoptimized: true
  },
  ...(process.env.STATIC_EXPORT === 'true' && { output: 'export' }),
};
module.exports = nextConfig;
