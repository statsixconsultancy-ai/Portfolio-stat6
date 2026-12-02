import Image from "next/image";

/** Official STAT6 wordmark (dark on transparent). Pass `invert` on dark surfaces to render it white. */
export function Logo({ className = "", invert = false, height = 26 }: { className?: string; invert?: boolean; height?: number }) {
  return (
    <Image
      src="/stat6-logo.png"
      alt="STAT6"
      width={Math.round((773 / 230) * height)}
      height={height}
      priority
      className={`w-auto ${invert ? "brightness-0 invert" : ""} ${className}`}
      style={{ height }}
    />
  );
}
