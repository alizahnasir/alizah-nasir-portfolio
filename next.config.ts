import path from "path";
import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : "standalone",

  basePath: isGitHubPages ? "/alizah-nasir-portfolio" : "",

  assetPrefix: isGitHubPages ? "/alizah-nasir-portfolio/" : "",

  trailingSlash: true,

  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isGitHubPages,
  },

  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
