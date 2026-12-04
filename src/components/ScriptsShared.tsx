"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { FORM_NOTICE } from "@/lib/site";

/** Behaviour shared by designs B and C: header state, mobile menu, lightbox,
 *  itinerary toggle and demo forms. Re-attached on every route change. */
export default function ScriptsShared({ design }: { design: string }) {
  const pathname = usePathname();

  useEffect(() => {
    const ac = new AbortController();
    const on = { signal: ac.signal } as AddEventListenerOptions;
    const home = pathname === `/${design}`;
    const tour = pathname.startsWith(`/${design}/tours/`);
    document.body.classList.toggle("inner", !home && !tour);

    const header = document.querySelector("[data-header]");
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { ...on, passive: true });

    const menu = document.querySelector("[data-menu]");
    const toggles = document.querySelectorAll("[data-menu-toggle]");
    const setMenu = (open: boolean) => {
      menu?.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      toggles.forEach((b) => b.setAttribute("aria-expanded", String(open)));
    };
    setMenu(false);
    toggles.forEach((b) => b.addEventListener("click", () => setMenu(!menu?.classList.contains("is-open")), on));
    menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false), on));

    const lb = document.getElementById("lightbox");
    const img = lb?.querySelector("img");
    document.querySelectorAll<HTMLAnchorElement>("[data-lightbox]").forEach((a) =>
      a.addEventListener(
        "click",
        (e) => {
          e.preventDefault();
          if (img) img.src = a.getAttribute("href") ?? "";
          lb?.classList.add("is-open");
        },
        on,
      ),
    );
    lb?.addEventListener("click", () => lb.classList.remove("is-open"), on);
    document.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape") {
          lb?.classList.remove("is-open");
          setMenu(false);
        }
      },
      on,
    );

    const t = document.querySelector<HTMLButtonElement>("[data-toggle-days]");
    t?.addEventListener(
      "click",
      () => {
        const days = Array.from(document.querySelectorAll<HTMLDetailsElement>(".day"));
        const closed = days.some((x) => !x.open);
        days.forEach((x) => {
          x.open = closed;
        });
        t.textContent = closed ? "Collapse all days" : "Expand all days";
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
      document.body.classList.remove("menu-open");
    };
  }, [pathname, design]);

  return null;
}
