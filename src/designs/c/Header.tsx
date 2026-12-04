"use client";

import Link from "next/link";
import { useActiveNav } from "@/lib/useActiveNav";

export default function Header() {
  const active = useActiveNav("c");
  return (
    <>
      <header className="hdr" data-header="">
        <div className="wrap">
          <Link className="logo" href="/c">
            <img src="/img/2022/12/gpa-logo.png" alt="" width="44" height="48" />
            <span>
              <b>
                Green <span>Peru</span> Adventures
              </b>
              <small>Tour operator in Cusco since 2011</small>
            </span>
          </Link>
          <nav className="nav" data-menu="" aria-label="Main">
            <Link data-nav="home" aria-current={active === "home" ? "page" : undefined} href="/c">
              Home
            </Link>{" "}
            <Link data-nav="who" aria-current={active === "who" ? "page" : undefined} href="/c/who-we-are">
              Who We Are
            </Link>{" "}
            <Link data-nav="why" aria-current={active === "why" ? "page" : undefined} href="/c/why-with-us">
              Why with Us
            </Link>{" "}
            <Link data-nav="tours" aria-current={active === "tours" ? "page" : undefined} href="/c/tours">
              Tours
            </Link>{" "}
            <Link
              data-nav="info"
              aria-current={active === "info" ? "page" : undefined}
              href="/c/information-about-peru"
            >
              Information About Peru
            </Link>{" "}
            <Link data-nav="contact" aria-current={active === "contact" ? "page" : undefined} href="/c/contact">
              Contact Us
            </Link>{" "}
            <Link data-nav="blog" aria-current={active === "blog" ? "page" : undefined} href="/c/blog">
              Blog
            </Link>
          </nav>
          <Link className="btn btn--sm" href="/c/contact">
            Plan Your Trip
          </Link>{" "}
          <button className="burger" type="button" data-menu-toggle="" aria-label="Menu" aria-expanded="false">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 6h18M3 12h18M3 18h12" />
            </svg>
          </button>
        </div>
      </header>
    </>
  );
}
