"use client";

import { useEffect, useRef } from "react";

/**
 * VideoAsk iframe from the Influencer Partnerships page, with the page's
 * original resize script (16:9 below 768px, 640px tall above).
 */
export default function VideoAskEmbed({ src }: { src: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const iframe = ref.current;
    if (!iframe) return;
    const onMessage = (e: MessageEvent) => {
      const m = e.data as { height?: number; width?: number } | null;
      if (!m || typeof m !== "object" || m.height == null) return;
      iframe.style.height = m.height + "px";
      if (m.width != null) iframe.style.width = m.width + "px";
    };
    const resize = () => {
      iframe.style.height = window.innerWidth < 768 ? `${window.innerWidth / (16 / 9)}px` : "640px";
    };
    window.addEventListener("message", onMessage);
    window.addEventListener("resize", resize);
    resize();
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <iframe
      ref={ref}
      src={src}
      allow="camera *; microphone *; autoplay *; encrypted-media *; fullscreen *; display-capture *;"
      width="100%"
      height="640px"
      style={{ border: "none", borderRadius: "25px", aspectRatio: "16/9", width: "100%", maxWidth: "100%" }}
      id="child-iframe"
    />
  );
}
