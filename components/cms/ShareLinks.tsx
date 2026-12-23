"use client";

import { asset } from "@/lib/asset";
import type { MouseEvent } from "react";

const NETWORKS = [
  { key: "twitter", icon: asset("/images/65a0f6d1cf8275464b43b542_TwT.svg"), label: "Share on X" },
  { key: "facebook", icon: asset("/images/65a0f6d1cf8275464b43b541_FB.svg"), label: "Share on Facebook" },
  { key: "linkedin", icon: asset("/images/65a0f6d1cf8275464b43b540_Linked.svg"), label: "Share on LinkedIn" },
  { key: "instagram", icon: asset("/images/65a0f6d1cf8275464b43b543_Insta.svg"), label: "Share on Instagram" },
] as const;

function shareUrl(network: (typeof NETWORKS)[number]["key"], url: string, title: string) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  switch (network) {
    case "twitter":
      return `https://twitter.com/intent/tweet?url=${u}&text=${t}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${u}`;
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${u}`;
    case "instagram":
      return "https://www.instagram.com/";
  }
}

/** "Share This" icons on a tool page (replaces the Refokus social-share script). */
export default function ShareLinks({ title }: { title: string }) {
  function onClick(e: MouseEvent<HTMLAnchorElement>, network: (typeof NETWORKS)[number]["key"]) {
    e.preventDefault();
    const url = window.location.href;
    // Instagram has no share link: copy the page address, then open Instagram
    if (network === "instagram") navigator.clipboard?.writeText(url).catch(() => {});
    window.open(shareUrl(network, url, title), "_blank", "noopener,noreferrer");
  }
  return (
    <div className="blog-post-icons">
      {NETWORKS.map((n) => (
        <a
          key={n.key}
          {...{ [`r-share-${n.key}`]: "1" }}
          href="#"
          target="_blank"
          aria-label={n.label}
          className="team-icons-link smaller w-inline-block"
          onClick={(e) => onClick(e, n.key)}
        >
          <img src={n.icon} loading="lazy" alt="" className="team-icons" />
        </a>
      ))}
    </div>
  );
}
