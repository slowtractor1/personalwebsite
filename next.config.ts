import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old links to /products go to the Tools page
  async redirects() {
    return [{ source: "/products", destination: "/tools", permanent: true }];
  },
};

export default nextConfig;
