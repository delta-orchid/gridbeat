import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["10.0.0.2"],
  async redirects() {
    return [
      {
        source: "/notes",
        destination: "/basics",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
