function normalizeBasePath(value?: string): string {
  const segment = value?.trim().replace(/^\/+|\/+$/g, "") ?? "";
  return segment ? `/${segment}` : "";
}

export function buildPublicAssetUrl(assetPath: string): string {
  const normalizedAssetPath = assetPath.trim().replace(/^\/+/, "");
  const basePath = normalizeBasePath(
    process.env.NEXT_PUBLIC_PUBLISH_BASE_PATH ?? process.env.PUBLISH_BASE_PATH,
  );

  return `${basePath}/${normalizedAssetPath}`;
}
