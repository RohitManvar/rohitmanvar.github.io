"use client";

import { useEffect, useRef, useState } from "react";

/** The real cover, faded in over the drawn one. If it cannot load, the drawn cover simply stays. */
export function CoverPhoto({ src }: { src: string }) {
  const image = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);
  // Open Library answers a missing cover with a 1px image
  const check = () => setReady((image.current?.naturalWidth ?? 0) > 20);
  useEffect(() => {
    if (image.current?.complete) check();
  }, []);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={image}
      className="cover-photo"
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={check}
      style={{ opacity: ready ? 1 : 0 }}
    />
  );
}
