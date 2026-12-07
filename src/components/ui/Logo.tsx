import { asset } from "@/lib/site";

/** Official wordmark lockup (original SVG, unmodified). */
export function Wordmark({ height = 36, className }: { height?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset("/brand/showshelf-wordmark.svg")} alt="ShowShelf" height={height} width={Math.round(height * 3.48)} className={className} style={{ height, width: "auto" }} />
  );
}
export function Mark({ size = 40, className, glow }: { size?: number; className?: string; glow?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset("/brand/showshelf-mark.svg")} alt="" aria-hidden width={size} height={Math.round(size * 1.348)} className={className} style={{ height: size * 1.348, width: size, filter: glow ? "drop-shadow(0 0 24px rgba(198,255,77,.45))" : undefined }} />
  );
}
