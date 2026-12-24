/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/index.html", destination: "/", permanent: true }];
  },
  async headers() {
    // Keep the fact sheets accessible while directing Google searchers to the buyer pages.
    return ["/llms.txt", "/llms-full.txt"].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "googlebot: noindex" }],
    }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 Days Cache
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "three", "canvas-confetti"],
  },
};

export default nextConfig;
