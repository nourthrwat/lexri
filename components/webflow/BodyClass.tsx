"use client";

import { useEffect } from "react";

/** Adds a class to <body> while the page is shown (Webflow sets body classes per page). */
export default function BodyClass({ name }: { name: string }) {
  useEffect(() => {
    const classes = name.split(" ").filter(Boolean);
    document.body.classList.add(...classes);
    return () => document.body.classList.remove(...classes);
  }, [name]);
  return null;
}
