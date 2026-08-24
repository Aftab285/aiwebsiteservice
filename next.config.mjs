/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'aiwebsiteservice.com',
          },
        ],
        destination: 'https://www.aiwebsiteservice.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
