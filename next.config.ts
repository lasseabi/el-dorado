// Lasse Hammann · Standalone localhost configuration.
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", trailingSlash: true, basePath: process.env.NEXT_PUBLIC_BASE_PATH || "/el-dorado",
  agentRules: false,
  devIndicators: false,
  poweredByHeader: false,
};

export default nextConfig;

