/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // fully static HTML/CSS/JS — no Node server needed
  distDir: 'dist',           // build output goes to /dist
  trailingSlash: false,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true }, // required for static export
};
export default nextConfig;
