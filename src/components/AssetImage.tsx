import type { ImgHTMLAttributes } from "react";
import { imageMetadata } from "../imageAssets";

export function AssetImage({ src, alt, className, style, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  if (!src) {
    return <span className={`missing-image ${className ?? ""}`} role="img" aria-label={alt ? `Image unavailable: ${alt}` : "Image unavailable"}>
      Image unavailable
    </span>;
  }
  const image = imageMetadata.get(src);
  return <img
    src={src}
    alt={alt}
    className={className}
    width={image?.width}
    height={image?.height}
    decoding="async"
    style={{ objectPosition: image?.position ?? "center", ...style }}
    {...props}
  />;
}
