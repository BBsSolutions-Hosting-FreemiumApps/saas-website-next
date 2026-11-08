import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for the standalone Docker build used by Coolify.
  output: "standalone",
  // Repo root for file tracing; avoids the multi-lockfile inference warning.
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
