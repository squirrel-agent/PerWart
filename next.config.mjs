/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/PerWart',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig