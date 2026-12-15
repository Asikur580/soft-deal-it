/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep a production export build from overwriting an active dev server's assets.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
