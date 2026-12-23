import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export', // plain HTML in /out, no server
  trailingSlash: true, // keeps /privacy/ and /support/, the URLs the app and App Store use
  images: { unoptimized: true },
};

export default config;
