/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  async rewrites() {
    const origin = process.env.API_ORIGIN ?? 'http://127.0.0.1:4000';
    return [{ source: '/api/:path*', destination: `${origin}/api/:path*` }];
  },
};

export default nextConfig;
