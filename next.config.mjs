/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ],
    // Resized images are cached for a year (server, Cloudflare and browser)
    // instead of the 60-second default, so GoDaddy resizes each size once.
    minimumCacheTTL: 31536000,
    // No 2048/3840 variants: full-bleed photos top out at 1920px wide.
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920]
  },
  // Permanent redirects keep one URL per page for search engines.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.terranovasourcing.in" }],
        destination: "https://terranovasourcing.in/:path*",
        permanent: true
      },
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/blog", destination: "/testimonials-blog", permanent: false },
      { source: "/projects/the-house-of-grain", destination: "/projects/paradise-developers", permanent: true }
    ];
  }
};

export default nextConfig;
