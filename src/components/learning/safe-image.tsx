import { useEffect, useRef, useState, type ImgHTMLAttributes, type ReactNode } from "react";

// Local images live in public/images and are referenced by absolute path so they
// resolve the same way in dev, production builds and self-hosted copies.
export const PLANT_IMAGE = "/images/photosynthesis-plant.png";

type SafeImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  /** Rendered in place of the image when it cannot be loaded. */
  fallback?: ReactNode;
};

/** An image that swaps to a fallback instead of showing a broken-image box. */
export function SafeImage({ fallback = null, onError, ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // A failure before the page becomes interactive never fires onError, so check once on mount.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [props.src]);

  if (failed || !props.src) return <>{fallback}</>;
  return (
    <img
      ref={ref}
      {...props}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
    />
  );
}
