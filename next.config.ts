import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the network address used by this development machine. This keeps
  // Next.js development assets available when the app is opened via that URL.
  allowedDevOrigins: ['26.21.176.91'],
};

export default nextConfig;
