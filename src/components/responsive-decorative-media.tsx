import { buildPublicAssetUrl } from "@/lib/public-asset-url";

const mediaAssets = {
  "weatherline-hero": {
    desktop: { basename: "weatherline-hero-desktop", width: 2560, height: 1440 },
    mobile: { basename: "weatherline-hero-mobile", width: 1440, height: 2560 },
  },
  "request-gutter": {
    desktop: { basename: "request-gutter-desktop", width: 900, height: 1800 },
    mobile: { basename: "request-gutter-mobile", width: 1440, height: 2560 },
  },
} as const;

type DecorativeMediaRole = keyof typeof mediaAssets;

type ResponsiveDecorativeMediaProps = {
  role: DecorativeMediaRole;
  className?: string;
  priority?: boolean;
};

function sourceUrl(basename: string, extension: "avif" | "webp") {
  return buildPublicAssetUrl(`/media/${basename}.${extension}`);
}

export function ResponsiveDecorativeMedia({
  role,
  className,
  priority = false,
}: ResponsiveDecorativeMediaProps) {
  const asset = mediaAssets[role];

  return (
    <picture
      className={className}
      data-decorative-media={role}
    >
      <source
        media="(max-width: 760px)"
        type="image/avif"
        srcSet={sourceUrl(asset.mobile.basename, "avif")}
      />
      <source
        media="(max-width: 760px)"
        type="image/webp"
        srcSet={sourceUrl(asset.mobile.basename, "webp")}
      />
      <source type="image/avif" srcSet={sourceUrl(asset.desktop.basename, "avif")} />
      <source type="image/webp" srcSet={sourceUrl(asset.desktop.basename, "webp")} />
      <img
        src={sourceUrl(asset.desktop.basename, "webp")}
        alt=""
        width={asset.desktop.width}
        height={asset.desktop.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}
