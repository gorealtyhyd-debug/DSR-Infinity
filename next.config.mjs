import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @type {(phase: string) => import('next').NextConfig} */
export default function nextConfig(phase) {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    output: isDev ? undefined : 'export',   // fully static HTML/CSS/JS on build
    distDir: isDev ? '.next-dev' : 'dist',  // isolate dev server from build .next cache and /dist export
    trailingSlash: true,
    reactStrictMode: true,
    poweredByHeader: false,
    images: { unoptimized: true },        // required for static export
  };
}
