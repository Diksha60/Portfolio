import Image, { type ImageProps } from "next/image";
import { cn, isSvg } from "@/lib/utils";

/**
 * next/image wrapper: SVG placeholders bypass the optimizer (it rejects SVG by default).
 * The bundled light placeholders flip to a dark version of the same hue in the dark theme.
 */
export function Img({ className, ...props }: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";
  return (
    <Image
      {...props}
      className={cn(className, src.startsWith("/placeholders/") && "dark:hue-rotate-180 dark:invert")}
      unoptimized={props.unoptimized ?? isSvg(src)}
      alt={props.alt}
    />
  );
}
