import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/blog-van-gogh",
  trailingSlash: true,

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
