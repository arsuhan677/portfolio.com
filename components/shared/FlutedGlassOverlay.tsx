type FlutedGlassOverlayProps = {
  /** Use "band" on bottom CTA banners and "hero" on top hero headers. */
  variant?: "hero" | "band";
};

export function FlutedGlassOverlay({
  variant = "hero",
}: FlutedGlassOverlayProps) {
  const maskGradient =
    variant === "band"
      ? "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.85) 35%, rgba(0,0,0,0.85) 75%, rgba(0,0,0,0.45) 100%)"
      : "linear-gradient(180deg, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.86) 28%, rgba(0,0,0,0.9) 82%, transparent 100%)";

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(255,255,255,0.065) 0px, rgba(255,255,255,0.032) 3px, rgba(255,255,255,0.01) 14px, rgba(255,255,255,0) 28px, rgba(8,12,48,0.022) 37px, rgba(255,255,255,0.065) 38px)",
        maskImage: maskGradient,
        WebkitMaskImage: maskGradient,
      }}
    />
  );
}
