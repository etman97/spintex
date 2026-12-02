"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Background video for the home hero. A small poster image paints first (fast LCP);
 * the video is only fetched after the page has loaded, and never on phones,
 * slow / data-saver connections, or when the visitor prefers reduced motion.
 */
export default function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const [showVideo, setShowVideo] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const connection = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } })
      .connection;
    const slow = connection?.saveData || /(^|-)2g$|^3g$/.test(connection?.effectiveType ?? "");
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (slow || !wide || calm) return;

    const start = () => setShowVideo(true);
    if (document.readyState === "complete") start();
    else {
      window.addEventListener("load", start, { once: true });
      return () => window.removeEventListener("load", start);
    }
  }, []);

  return (
    <>
      <Image
        src={poster}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover scale-105"
      />
      {showVideo && (
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 w-full h-full object-cover scale-105 transition-opacity duration-700 ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </>
  );
}
