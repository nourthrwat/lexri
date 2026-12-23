"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement> & { [key: `data-${string}`]: string | undefined };

const EASINGS: Record<string, string> = {
  ease: "ease",
  linear: "linear",
  "ease-in": "ease-in",
  "ease-out": "ease-out",
  "ease-in-out": "ease-in-out",
  "ease-out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
  "ease-in-expo": "cubic-bezier(0.95, 0.05, 0.795, 0.035)",
  "ease-in-out-expo": "cubic-bezier(1, 0, 0, 1)",
  "ease-out-quart": "cubic-bezier(0.165, 0.84, 0.44, 1)",
  "ease-out-cubic": "cubic-bezier(0.215, 0.61, 0.355, 1)",
  "ease-out-quint": "cubic-bezier(0.23, 1, 0.32, 1)",
};

/**
 * Webflow slider (.w-slider) with the same data-* settings Webflow reads:
 * data-animation="slide", data-duration, data-easing, data-infinite,
 * data-autoplay, data-delay, data-disable-swipe and the generated nav dots.
 */
export default function WebflowSlider({ children, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const slides = Array.from(root.querySelectorAll<HTMLElement>(":scope > .w-slider-mask > .w-slide"));
    const n = slides.length;
    if (!n) return;
    const duration = Number(root.dataset.duration ?? 500);
    const ease = EASINGS[root.dataset.easing ?? "ease"] ?? "ease";
    const infinite = root.dataset.infinite === "true";
    const autoplay = root.dataset.autoplay === "true";
    const delay = Number(root.dataset.delay ?? 4000);
    const left = root.querySelector<HTMLElement>(":scope > .w-slider-arrow-left");
    const right = root.querySelector<HTMLElement>(":scope > .w-slider-arrow-right");
    const nav = root.querySelector<HTMLElement>(":scope > .w-slider-nav");
    let index = 0;
    let busy = false;
    const positions = slides.map((_, i) => i); // visual position relative to the current slide

    const place = (animate: boolean) => {
      slides.forEach((s, i) => {
        s.style.transition = animate ? `transform ${duration}ms ${ease}` : "none";
        s.style.transform = `translateX(${(positions[i] - i) * 100}%)`;
        s.setAttribute("aria-hidden", positions[i] === 0 ? "false" : "true");
      });
    };

    // nav dots, generated like Webflow does
    const dots: HTMLElement[] = [];
    if (nav) {
      nav.innerHTML = "";
      slides.forEach((_, i) => {
        const d = document.createElement("div");
        d.className = "w-slider-dot" + (i === 0 ? " w-active" : "");
        d.setAttribute("role", "button");
        d.setAttribute("tabindex", i === 0 ? "0" : "-1");
        d.setAttribute("aria-label", `Show slide ${i + 1} of ${n}`);
        if (nav.classList.contains("w-num")) d.textContent = String(i + 1);
        d.addEventListener("click", () => go(i, i > index ? 1 : -1));
        nav.appendChild(d);
        dots.push(d);
      });
    }

    const go = (to: number, dir: 1 | -1) => {
      if (busy || to === index) return;
      if (!infinite && (to < 0 || to >= n)) return;
      to = ((to % n) + n) % n;
      busy = true;
      // put the target slide next to the current one, on the side it comes from
      slides.forEach((_, i) => {
        positions[i] = i === index ? 0 : i === to ? dir : 2 * dir;
      });
      place(false);
      void root.offsetWidth;
      slides.forEach((_, i) => {
        positions[i] = i === to ? 0 : i === index ? -dir : -2 * dir;
      });
      place(true);
      index = to;
      dots.forEach((d, i) => {
        d.classList.toggle("w-active", i === index);
        d.setAttribute("tabindex", i === index ? "0" : "-1");
      });
      updateArrows();
      window.setTimeout(() => {
        busy = false;
      }, duration);
    };
    const next = () => go(index + 1 >= n && !infinite ? index : index + 1, 1);
    const prev = () => go(index - 1 < 0 && !infinite ? index : index - 1, -1);

    const updateArrows = () => {
      if (infinite || root.dataset.hideArrows !== "true") return;
      if (left) left.style.display = index === 0 ? "none" : "";
      if (right) right.style.display = index === n - 1 ? "none" : "";
    };

    // start: slide 0 visible, the rest to the right
    slides.forEach((_, i) => (positions[i] = i));
    place(false);
    updateArrows();

    const onLeft = () => prev();
    const onRight = () => next();
    const onKey = (fn: () => void) => (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fn();
      }
    };
    const keyL = onKey(prev);
    const keyR = onKey(next);
    for (const [el, label, click, key] of [
      [left, "previous slide", onLeft, keyL],
      [right, "next slide", onRight, keyR],
    ] as const) {
      if (!el) continue;
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
      el.setAttribute("aria-label", label);
      el.addEventListener("click", click);
      el.addEventListener("keydown", key);
    }

    // swipe
    let startX: number | null = null;
    const down = (e: PointerEvent) => {
      if (root.dataset.disableSwipe === "true" || e.pointerType === "mouse") return;
      startX = e.clientX;
    };
    const up = (e: PointerEvent) => {
      if (startX == null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    };
    root.addEventListener("pointerdown", down);
    root.addEventListener("pointerup", up);

    let timer = 0;
    if (autoplay) timer = window.setInterval(next, delay + duration);

    return () => {
      left?.removeEventListener("click", onLeft);
      right?.removeEventListener("click", onRight);
      left?.removeEventListener("keydown", keyL);
      right?.removeEventListener("keydown", keyR);
      root.removeEventListener("pointerdown", down);
      root.removeEventListener("pointerup", up);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div ref={ref} role="region" aria-label="carousel" {...rest}>
      {children}
    </div>
  );
}
