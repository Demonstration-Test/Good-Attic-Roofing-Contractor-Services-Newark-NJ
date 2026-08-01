import type { NextConfig } from "next";

export function resolvePublishBasePath(value?: string): string {
  const segment = value?.trim().replace(/^\/+|\/+$/g, "") ?? "";

  if (!segment) return "";
  if (!/^[A-Za-z0-9._-]+$/.test(segment)) {
    throw new Error("PUBLISH_BASE_PATH must contain a single repository segment.");
  }

  return `/${segment}`;
}

const publishBasePath = resolvePublishBasePath(process.env.PUBLISH_BASE_PATH);

const nextConfig: NextConfig = {
  basePath: publishBasePath,
  env: {
    NEXT_PUBLIC_PUBLISH_BASE_PATH: publishBasePath,
  },
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
