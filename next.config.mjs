/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Serve AVIF/WebP to browsers that support them (much smaller than PNG/JPEG).
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    // Files in /public keep the same name when replaced, so cache for a week
    // (not "immutable") and let browsers revalidate after that.
    const week = "public, max-age=604800, stale-while-revalidate=86400";
    return [
      { source: "/videos/:path*", headers: [{ key: "Cache-Control", value: week }] },
      {
        source: "/:file(.+\\.(?:png|jpg|jpeg|webp|avif|svg|ico))",
        headers: [{ key: "Cache-Control", value: week }],
      },
    ];
  },
};

export default nextConfig;
