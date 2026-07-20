/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        // Apply to all routes
        source: '/:path*',
        headers: [
          {
            key: 'Permissions-Policy',
            // Allow camera for same-origin (self). Add specific domains in quotes if you embed elsewhere.
            value: 'camera=(self)'
          },
        ],
      },
    ]
  },
}

export default nextConfig
