import Image from "next/image";

export function BrowserFrame({
  src,
  alt,
  host,
  priority = false,
  video,
  sizes = "(min-width:1024px) 60vw, 100vw",
}: {
  src: string;
  alt: string;
  host: string;
  priority?: boolean;
  video?: string;
  sizes?: string;
}) {
  return (
    <div className="frame">
      <div className="frame-bar" aria-hidden="true">
        <span className="frame-dot" />
        <span className="frame-dot" />
        <span className="frame-dot" />
        <span className="frame-url">{host}</span>
      </div>
      <div className="zoom-img relative aspect-[1440/900] overflow-hidden bg-graphite">
        {video ? (
          <video className="absolute inset-0 h-full w-full object-cover object-top" src={video} poster={src} autoPlay loop muted playsInline preload="metadata" aria-label={alt} />
        ) : (
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
        )}
      </div>
    </div>
  );
}

export function PhoneFrame({ src, alt, sizes = "220px" }: { src: string; alt: string; sizes?: string }) {
  return (
    <div className="phone">
      <div className="relative aspect-[390/844] bg-graphite">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}
