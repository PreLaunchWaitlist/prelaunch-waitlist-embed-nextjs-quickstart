import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Generate a fully static export into `out/` — drop onto any static host
  // (Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.) with no Node server.
  output: 'export',
};

export default nextConfig;
