"use client";

import React, { useState, useEffect } from "react";

export interface SafeImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src?: string;
  fallbackSrc?: string;
}

/**
 * Resilient image component that gracefully handles loading errors,
 * provides reliable fallbacks, and prevents layout breaks.
 */
export function SafeImage({
  src,
  alt = "",
  fallbackSrc = "/images/hero/hero-slide-5-community.jpg",
  className = "",
  loading = "lazy",
  decoding = "async",
  onError,
  ...props
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState<string | undefined>(src);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    setImgSrc(src);
    setHasFailed(false);
  }, [src]);

  return (
    <img
      src={imgSrc || fallbackSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={className}
      onError={(e) => {
        if (!hasFailed && fallbackSrc && imgSrc !== fallbackSrc) {
          setHasFailed(true);
          setImgSrc(fallbackSrc);
        }
        onError?.(e);
      }}
      {...props}
    />
  );
}
