import Image from "next/image";
import type { CSSProperties } from "react";

import s from "./branded-photo.module.css";

/**
 * A photo with the company's logo printed on a flat surface in it: the side
 * of a trailer, a warehouse wall, a container. The logo is placed with CSS
 * (position and size in % of the photo, plus a 3D transform for the
 * surface's angle) and blended so it reads as paint, not a sticker.
 *
 * Tune `mark` against screenshots until the perspective matches the
 * surface; if it never does, use the photo without a logo.
 */
export type Mark = {
  /** Logo file under public/, e.g. "/clients/X/logo.png". */
  src: string;
  /** Logo's intrinsic size, for the aspect ratio. */
  width: number;
  height: number;
  /** Left / top of the logo box, % of the photo. */
  x: number;
  y: number;
  /** Logo width, % of the photo width. */
  w: number;
  /** CSS transform for the surface, e.g. "perspective(600px) rotateY(-24deg)". */
  transform?: string;
  /** How the logo meets the surface (default "multiply" for light surfaces). */
  blend?: CSSProperties["mixBlendMode"];
  opacity?: number;
};

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  mark?: Mark;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export default function BrandedPhoto({ src, alt, width, height, mark, className, sizes, priority }: Props) {
  return (
    <div className={`${s.frame} ${className ?? ""}`}>
      <Image className={s.photo} src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
      {mark && (
        <Image
          className={s.mark}
          src={mark.src}
          alt=""
          aria-hidden="true"
          width={mark.width}
          height={mark.height}
          style={{
            left: `${mark.x}%`,
            top: `${mark.y}%`,
            width: `${mark.w}%`,
            transform: mark.transform,
            mixBlendMode: mark.blend ?? "multiply",
            opacity: mark.opacity ?? 0.92,
          }}
        />
      )}
    </div>
  );
}
