"use client";

import { usePathname } from "next/navigation";

/** Maps the current URL to the menu key used by the headers' `data-nav` attributes. */
const KEYS: Record<string, string> = {
  "": "home",
  "who-we-are": "who",
  "why-with-us": "why",
  tours: "tours",
  "information-about-peru": "info",
  contact: "contact",
  blog: "blog",
};

export function useActiveNav(design: string): string {
  const pathname = usePathname() ?? "";
  const rest = pathname.replace(new RegExp(`^/${design}/?`), "");
  return KEYS[rest.split("/")[0]] ?? "";
}
