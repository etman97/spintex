"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Background video for the home hero: the company's YouTube video, the same one
 * spin-tex.com plays. The poster photo paints first (fast LCP); the YouTube player
 * is only loaded after the page has loaded, and never on phones, slow / data-saver
 * connections, or when the visitor prefers reduced motion.
 */
export default function HeroVideo({ youtubeId, poster }: { youtubeId: string; poster: string }) {
  const [showVideo, setShowVideo] = useState(false);
  const [ready, setReady] = useState(false);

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

  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    loop: "1",
    playlist: youtubeId, // required for loop to work on a single video
    controls: "0",
    disablekb: "1",
    fs: "0",
    iv_load_policy: "3",
    modestbranding: "1",
    playsinline: "1",
    rel: "0",
  });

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
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?${params}`}
          title="Spintex factory video"
          aria-hidden="true"
          tabIndex={-1}
          allow="autoplay; encrypted-media; picture-in-picture"
          // Give the player a moment to start so its loading UI never shows.
          onLoad={() => setTimeout(() => setReady(true), 1500)}
          // 16:9 iframe sized to always cover the hero, like object-fit: cover.
          className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
            w-[max(100%,177.78vh)] h-[max(100%,56.25vw)] scale-110 border-0 transition-opacity duration-1000 ${
              ready ? "opacity-100" : "opacity-0"
            }`}
        />
      )}
    </>
  );
}
