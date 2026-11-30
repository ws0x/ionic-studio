import Image from "next/image";

/**
 * Official Ionic wordmark (public/brand/ionic-wordmark.png — white artwork on transparent).
 * Replace that single file (ideally with an SVG/high-res PNG from the brand kit) to update everywhere.
 * `dark` renders the mark in black for light backgrounds.
 */
export function Logo({
  dark = false,
  className = "h-7 sm:h-8",
  priority = false,
}: {
  dark?: boolean;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/ionic-wordmark.png"
      alt="Ionic"
      width={1058}
      height={343}
      fetchPriority={priority ? "high" : undefined}
      loading={priority ? "eager" : undefined}
      sizes="(min-width: 640px) 240px, 200px"
      quality={100}
      className={`w-auto transition-[filter] duration-300 ${dark ? "brightness-0" : ""} ${className}`}
    />
  );
}
