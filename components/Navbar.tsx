"use client";

import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LOGO = asset("/images/67347c85683eebf779a3470c_lexrilogo-1-.png");
const LOGO_SRCSET =
  asset("/images/67347c85683eebf779a3470c_lexrilogo-1-p-500.png 500w, /images/67347c85683eebf779a3470c_lexrilogo-1-.png 772w");
const LOGO_SIZES = "(max-width: 479px) 98vw, (max-width: 767px) 99vw, (max-width: 772px) 100vw, 772px";
const FLAG = asset("/images/66699cc4d9bc0d9a5ddf3a1b_flagpack-gb-ukm.svg");
const MENU_LOTTIE = asset("/lottie/65a0f6d1cf8275464b43b56e_Menu-Icon-White.json");
const APP_LINK = "https://lexri.applywise.com/lexri-website";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/our-app", label: "Our App" },
  { href: "/blog", label: "AI Tools" },
];

function current(pathname: string, href: string) {
  return (pathname.replace(/\/$/, "") || "/") === href;
}

/**
 * Site navbar (Webflow .navbar.w-nav, collapse "all").
 * The open/close animation itself comes from the Webflow interactions
 * ("Menu -> Open" / "Menu -> close"), triggered through wf:navbar-* events.
 */
export default function Navbar() {
  const pathname = usePathname();
  // Menus remember the page they were opened on, so they close by themselves on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [localeOpenOn, setLocaleOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const localeOpen = localeOpenOn === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) =>
    setOpenOn((cur) => ((typeof v === "function" ? v(cur === pathname) : v) ? pathname : null));
  const setLocaleOpen = (v: boolean | ((o: boolean) => boolean)) =>
    setLocaleOpenOn((cur) => ((typeof v === "function" ? v(cur === pathname) : v) ? pathname : null));
  const navRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const localeRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);

  // Lottie menu icon
  useEffect(() => {
    let anim: { destroy: () => void } | null = null;
    let cancelled = false;
    (async () => {
      const [{ default: lottie }, json] = await Promise.all([
        import("lottie-web/build/player/lottie_light"),
        fetch(MENU_LOTTIE).then((r) => r.json()),
      ]);
      if (cancelled || !iconRef.current) return;
      const a = lottie.loadAnimation({
        container: iconRef.current,
        renderer: "svg",
        loop: false,
        autoplay: false,
        animationData: json,
      });
      a.goToAndStop(0, true);
      (iconRef.current as HTMLDivElement & { __wfLottie?: unknown }).__wfLottie = a;
      anim = a;
    })();
    return () => {
      cancelled = true;
      anim?.destroy();
    };
  }, []);

  // tell the interactions engine, lock page scroll while open (data-no-scroll)
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    navRef.current?.dispatchEvent(new Event(open ? "wf:navbar-open" : "wf:navbar-close"));
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // close the locale dropdown on outside click
  useEffect(() => {
    if (!localeOpen) return;
    const h = (e: MouseEvent) => {
      if (!localeRef.current?.contains(e.target as Node)) setLocaleOpenOn(null);
    };
    document.addEventListener("click", h);
    return () => document.removeEventListener("click", h);
  }, [localeOpen]);

  const homeCurrent = current(pathname, "/");

  return (
    <div
      ref={navRef}
      data-animation="default"
      className="navbar w-nav"
      data-easing2="ease"
      data-easing="ease"
      data-collapse="all"
      data-w-id="e0b516b2-bf57-08a9-1f3c-0329245b60b9"
      role="banner"
      data-no-scroll="1"
      data-duration="0"
      data-doc-height="1"
    >
      <div className="container nav-container">
        <div className="nav-menu-container">
          <Link
            href="/"
            aria-current={homeCurrent ? "page" : undefined}
            className={`brand-link w-nav-brand${homeCurrent ? " w--current" : ""}`}
          >
            <img
              src={LOGO}
              loading="lazy"
              width="Auto"
              sizes={LOGO_SIZES}
              alt=""
              srcSet={LOGO_SRCSET}
              className="brand-logo black"
            />
            <img
              src={LOGO}
              loading="lazy"
              width="Auto"
              sizes={LOGO_SIZES}
              alt=""
              srcSet={LOGO_SRCSET}
              className="brand-logo white"
            />
          </Link>
          <div className="nav-menu-wrapper">
            <div className="locales-wrapper w-locales-list">
              <div
                ref={localeRef}
                data-hover="false"
                data-delay="0"
                className={`w-dropdown${localeOpen ? " w--open" : ""}`}
              >
                <div
                  className={`w-dropdown-toggle${localeOpen ? " w--open" : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-haspopup="menu"
                  aria-expanded={localeOpen}
                  onClick={() => setLocaleOpen((v) => !v)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLocaleOpen((v) => !v);
                    }
                  }}
                >
                  <div className="w-icon-dropdown-toggle" />
                  <img width="24" height="16" alt="" src={FLAG} loading="lazy" className="image-2" />
                </div>
                <nav className={`dropdown-list w-dropdown-list${localeOpen ? " w--open" : ""}`}>
                  <div role="list" className="locales-list w-locales-items">
                    <div role="listitem" className="locale w-locales-item">
                      <Link hrefLang="en" href={pathname} aria-current="page" className="w-inline-block w--current">
                        <img width="Auto" loading="lazy" alt="" src={FLAG} className="localeimgdropdown" />
                      </Link>
                      <Link hrefLang="en" href={pathname} aria-current="page" className="link-2 w--current">
                        English
                      </Link>
                    </div>
                  </div>
                </nav>
              </div>
            </div>
            <nav role="navigation" className="nav-menu w-nav-menu" data-nav-menu-open={open ? "" : undefined}>
              <div className="nav-link-wrapper">
                <div className="nav-link-container">
                  {LINKS.map((l) => {
                    const cur = current(pathname, l.href);
                    return (
                      <div className="nav-link-holder" key={l.href}>
                        <Link
                          href={l.href}
                          aria-current={cur ? "page" : undefined}
                          className={`nav-link w-inline-block${cur ? " w--current" : ""}`}
                          onClick={() => setOpen(false)}
                        >
                          <div>{l.label}</div>
                        </Link>
                      </div>
                    );
                  })}
                </div>
                <div id="w-node-_335cb525-acbc-cbaa-f74e-d983edac55be-245b60b9" className="menu-info-holder">
                  <div className="menu-info-wrapper hide">
                    <div className="menu-info">
                      <img
                        src={asset("/images/65cb7753b6e3af161c002aff_lexri-logo-white.svg")}
                        loading="lazy"
                        width="Auto"
                        height="Auto"
                        alt=""
                      />
                    </div>
                    <div className="menu-link-holder">
                      <div className="menu-link-small"> </div>
                      <a href={APP_LINK} className="menu-link-small w-inline-block">
                        <div className="menu-link-text">Download Mobile App</div>
                      </a>
                    </div>
                  </div>
                  <div className="menu-info-wrapper-new">
                    <div className="menu-info">
                      <img
                        src={LOGO}
                        loading="lazy"
                        width="Auto"
                        height="Auto"
                        alt=""
                        srcSet={LOGO_SRCSET}
                        sizes="100vw"
                      />
                    </div>
                    <div className="menu-link-holder ml">
                      <div className="menu-link-small"> </div>
                      <a href={APP_LINK} className="menu-link-small w-inline-block">
                        <div className="menu-link-text">Download App</div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </nav>
            <div
              className={`menu-button w-nav-button${open ? " w--open" : ""}`}
              role="button"
              tabIndex={0}
              aria-label="menu"
              aria-haspopup="menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setOpen((v) => !v);
                }
              }}
            >
              <div
                ref={iconRef}
                data-is-ix2-target="1"
                className="menu-icon"
                data-w-id="d0a3092e-17f4-376f-15ae-1cc553f7ef18"
                data-animation-type="lottie"
                data-src={MENU_LOTTIE}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
