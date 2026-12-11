import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old Tools page is now Products
  async redirects() {
    return [{ source: "/tools", destination: "/products", permanent: true }];
  },
};

export default nextConfig;
