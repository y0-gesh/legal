/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // If hosted on GitHub Pages under a subpath like https://username.github.io/Privacy_Policies,
  // basePath can be set via env variable e.g. NEXT_PUBLIC_BASE_PATH
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
};

export default nextConfig;
