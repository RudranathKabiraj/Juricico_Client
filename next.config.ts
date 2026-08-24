import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 82],
  },
  async redirects() {
    return [
      { source: "/about/", destination: "/about", permanent: true },
      { source: "/team/", destination: "/team", permanent: true },
      { source: "/contact/", destination: "/contact", permanent: true },
      { source: "/appointment/", destination: "/appointment", permanent: true },
      { source: "/litigation/", destination: "/litigation", permanent: true },
      { source: "/debt-recovery/", destination: "/debt-recovery", permanent: true },
      { source: "/intellectual-property/", destination: "/intellectual-property", permanent: true },
      { source: "/compliance-management/", destination: "/compliance-management", permanent: true },
    ];
  },
};

export default nextConfig;
