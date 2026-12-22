import Image, { type ImageProps } from "next/image";
import sizes from "@/data/image-sizes.json";

const table = sizes as unknown as Record<string, [number, number]>;

type Props = Omit<ImageProps, "src" | "width" | "height"> & {
  /** Path under /public, e.g. "images/services/chiropractic-hero.jpg" (leading slash optional). */
  src: string;
  width?: number;
  height?: number;
};

/**
 * next/image wrapper that uses each file's real pixel dimensions (data/image-sizes.json,
 * regenerate with `npm run images:sizes`). The original PHP <img> tags sized to the file's
 * natural dimensions, so this keeps layout identical and prevents layout shift.
 */
export function SiteImage({ src, width, height, alt, ...rest }: Props) {
  const rel = src.replace(/^\/+/, "");
  const [w, h] = table[rel] ?? [width ?? 800, height ?? 600];
  return <Image src={"/" + encodeURI(rel)} width={w} height={h} alt={alt} {...rest} />;
}
