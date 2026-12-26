import { SIZES } from "./image-sizes.mjs";

/** Picks a small copy made by scripts/gen-image-sizes.mjs. Anything wider than
    the largest copy gets the original. */
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}) {
  return SIZES.includes(width) && src.includes("/assets/")
    ? `${src.replace("/assets/", `/assets-small/${width}/`)}.webp`
    : src;
}
