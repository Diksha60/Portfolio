import Image, { type ImageProps } from "next/image";
import { isSvg } from "@/lib/utils";

/** next/image wrapper: SVG placeholders bypass the optimizer (it rejects SVG by default). */
export function Img(props: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";
  return <Image {...props} unoptimized={props.unoptimized ?? isSvg(src)} alt={props.alt} />;
}
