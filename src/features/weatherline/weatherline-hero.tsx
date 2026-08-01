import { ResponsiveDecorativeMedia } from "@/components/responsive-decorative-media";

export function WeatherlineHero() {
  return (
    <div className="weatherline-hero" aria-hidden="true">
      <ResponsiveDecorativeMedia
        role="weatherline-hero"
        className="weatherline-hero__media"
        priority
      />
      <span className="weatherline-hero__rain" />
      <span className="weatherline-hero__field-line" />
    </div>
  );
}
