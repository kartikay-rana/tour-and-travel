"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { FORM_NOTICE } from "@/lib/site";

/** Design A behaviour: sticky header state, mobile drawer, mega menu, lightbox,
 *  tour-page tabs and itinerary toggle. Re-attached on every route change. */
export default function ScriptsA() {
  const pathname = usePathname();

  useEffect(() => {
    const ac = new AbortController();
    const on = { signal: ac.signal } as AddEventListenerOptions;
    document.body.classList.toggle("tour-page", pathname.startsWith("/a/tours/"));

    const header = document.querySelector(".site-header");
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { ...on, passive: true });

    const drawer = document.getElementById("drawer");
    const openers = document.querySelectorAll("[data-drawer-open]");
    const setDrawer = (open: boolean) => {
      drawer?.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      openers.forEach((b) => b.setAttribute("aria-expanded", String(open)));
    };
    setDrawer(false);
    openers.forEach((b) => b.addEventListener("click", () => setDrawer(true), on));
    document
      .querySelectorAll("[data-drawer-close]")
      .forEach((b) => b.addEventListener("click", () => setDrawer(false), on));
    drawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false), on));

    const mega = document.querySelector(".nav__item--mega");
    const closeMega = () => mega?.classList.remove("nav__item--open");
    closeMega();
    mega?.querySelectorAll(".mega a").forEach((a) => a.addEventListener("click", closeMega, on));
    document.addEventListener(
      "click",
      (e) => {
        if (mega && !mega.contains(e.target as Node)) closeMega();
      },
      on,
    );

    const lb = document.getElementById("lightbox");
    const lbImg = lb?.querySelector("img");
    const closeLb = () => {
      lb?.classList.remove("is-open");
      document.body.style.overflow = "";
    };
    document.querySelectorAll<HTMLAnchorElement>("[data-lightbox]").forEach((a) =>
      a.addEventListener(
        "click",
        (e) => {
          e.preventDefault();
          if (lbImg) lbImg.src = a.getAttribute("href") ?? "";
          lb?.classList.add("is-open");
          document.body.style.overflow = "hidden";
        },
        on,
      ),
    );
    lb?.addEventListener("click", closeLb, on);
    document.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape") {
          setDrawer(false);
          closeLb();
          closeMega();
        }
      },
      on,
    );

    const tabs = document.querySelectorAll<HTMLAnchorElement>(".tour-tabs a");
    let io: IntersectionObserver | undefined;
    if (tabs.length) {
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            tabs.forEach((t) => t.classList.toggle("is-active", t.getAttribute("href") === `#${en.target.id}`));
          }),
        { rootMargin: "-30% 0px -60% 0px" },
      );
      tabs.forEach((t) => {
        const s = document.querySelector(t.getAttribute("href") ?? "");
        if (s) observer.observe(s);
      });
      io = observer;
    }

    const toggle = document.querySelector<HTMLButtonElement>("[data-toggle-days]");
    toggle?.addEventListener(
      "click",
      () => {
        const days = Array.from(document.querySelectorAll<HTMLDetailsElement>(".day"));
        const anyClosed = days.some((d) => !d.open);
        days.forEach((d) => {
          d.open = anyClosed;
        });
        toggle.textContent = anyClosed ? "Collapse all days" : "Expand all days";
      },
      on,
    );

    document.querySelectorAll<HTMLFormElement>("form[data-demo]").forEach((f) =>
      f.addEventListener(
        "submit",
        (e) => {
          e.preventDefault();
          const b = f.querySelector<HTMLButtonElement>("[type=submit]");
          if (b) {
            b.textContent = FORM_NOTICE;
            b.disabled = true;
          }
        },
        on,
      ),
    );

    return () => {
      ac.abort();
      io?.disconnect();
      document.body.style.overflow = "";
    };
  }, [pathname]);

  return null;
}
