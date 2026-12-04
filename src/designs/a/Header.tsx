"use client";

import Link from "next/link";
import { useActiveNav } from "@/lib/useActiveNav";

export default function Header() {
  const active = useActiveNav("a");
  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="topbar__info">
            <a href="tel:+51993365936">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
              </svg>{" "}
              +51 993 365 936
            </a>{" "}
            <a href="mailto:info@greenperuadventures.com">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>{" "}
              info@greenperuadventures.com
            </a>{" "}
            <a
              href="https://maps.google.com/?q=APV+Villa+Paccarectambo+D-24+Huancaro+Santiago+Cusco"
              target="_blank"
              rel="noopener"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>{" "}
              Huancaro, Santiago · Cusco, Peru
            </a>
          </div>
          <div className="topbar__social">
            <a
              href="https://web.facebook.com/green.peru.adventures/"
              target="_blank"
              rel="noopener"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5Z" />
              </svg>
            </a>{" "}
            <a
              href="https://www.instagram.com/green_peru_adventures/"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>{" "}
            <a href="https://x.com/Green_Peru" target="_blank" rel="noopener" aria-label="X (Twitter)">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
              </svg>
            </a>{" "}
            <a
              href="https://www.youtube.com/@greenperuadventures1169"
              target="_blank"
              rel="noopener"
              aria-label="YouTube"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15V9l5.8 3-5.8 3Z" />
              </svg>
            </a>{" "}
            <a className="topbar__nl" href="https://www.reisnaarperu.com/" target="_blank" rel="noopener" lang="nl">
              Nederlands
            </a>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="container">
          <Link className="logo" href="/a" aria-label="Green Peru Adventures — home">
            <img src="/img/2022/12/gpa-logo.png" alt="" width="46" height="50" />{" "}
            <span className="logo__text">
              <span className="logo__name">
                Green <span>Peru</span> Adventures
              </span>{" "}
              <span className="logo__tag">Tour Operator · Cusco, Peru</span>
            </span>
          </Link>
          <nav className="nav" aria-label="Main">
            <ul className="nav__list">
              <li>
                <Link
                  className="nav__link"
                  data-nav="home"
                  aria-current={active === "home" ? "page" : undefined}
                  href="/a"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className="nav__link"
                  data-nav="who"
                  aria-current={active === "who" ? "page" : undefined}
                  href="/a/who-we-are"
                >
                  Who We Are
                </Link>
              </li>
              <li>
                <Link
                  className="nav__link"
                  data-nav="why"
                  aria-current={active === "why" ? "page" : undefined}
                  href="/a/why-with-us"
                >
                  Why with Us
                </Link>
              </li>
              <li className="nav__item--mega">
                <Link
                  className="nav__link"
                  data-nav="tours"
                  aria-current={active === "tours" ? "page" : undefined}
                  href="/a/tours"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  Tours{" "}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Link>
                <div className="mega" role="region" aria-label="Tour categories">
                  <div>
                    <h4>Machu Picchu</h4>
                    <ul>
                      <li>
                        <Link href="/a/tours#inca-trail">Inca Trails to Machu Picchu</Link>
                      </li>
                      <li>
                        <Link href="/a/tours#machu-picchu-treks">Alternative Treks</Link>
                      </li>
                      <li>
                        <Link href="/a/tours#machu-picchu-treks">Tours by Train</Link>
                      </li>
                      <li>
                        <Link href="/a/tours#machu-picchu-treks">Combined Tours</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4>Around Cusco</h4>
                    <ul>
                      <li>
                        <Link href="/a/tours#cusco">Classic Tours Around Cusco</Link>
                      </li>
                      <li>
                        <Link href="/a/tours#cusco">Adventure Tours</Link>
                      </li>
                      <li>
                        <Link href="/a/tours#cusco">1 Day Treks in Cusco</Link>
                      </li>
                      <li>
                        <Link href="/a/tours#cusco">Treks in Cusco</Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4>Beyond Cusco</h4>
                    <ul>
                      <li>
                        <Link href="/a/tours#beyond-cusco">Arequipa &amp; Colca Canyon</Link>
                      </li>
                      <li>
                        <Link href="/a/tours#beyond-cusco">Puno &amp; Lake Titicaca</Link>
                      </li>
                      <li>
                        <Link href="/a/tours#beyond-cusco">Nazca &amp; Lima</Link>
                      </li>
                      <li>
                        <Link href="/a/tours#beyond-cusco">Amazon &amp; Manu</Link>
                      </li>
                      <li>
                        <Link href="/a/tours#beyond-cusco">Peru &amp; Bolivia Packages</Link>
                      </li>
                    </ul>
                  </div>
                  <Link className="mega__feature" href="/a/tours/salkantay-trek">
                    <img src="/img/2025/05/salkantay-mountain.jpg" alt="Salkantay mountain trail" loading="lazy" />
                    <div>
                      <strong>Salkantay Trek to Machu Picchu</strong>
                      <span>5 days · from US$780</span>
                    </div>
                  </Link>
                  <div className="mega__all">
                    <span>Not sure which trip fits? We tailor every tour to you.</span>{" "}
                    <Link className="link-arrow" href="/a/tours">
                      View all tours{" "}
                      <svg
                        className="i-arrow"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </li>
              <li>
                <Link
                  className="nav__link"
                  data-nav="info"
                  aria-current={active === "info" ? "page" : undefined}
                  href="/a/information-about-peru"
                >
                  Information About Peru
                </Link>
              </li>
              <li>
                <Link
                  className="nav__link"
                  data-nav="contact"
                  aria-current={active === "contact" ? "page" : undefined}
                  href="/a/contact"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  className="nav__link"
                  data-nav="blog"
                  aria-current={active === "blog" ? "page" : undefined}
                  href="/a/blog"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </nav>
          <div className="header-cta">
            <Link className="btn btn--sm btn--keep" href="/a/contact">
              Plan Your Trip
            </Link>
          </div>
          <button
            className="burger"
            type="button"
            data-drawer-open=""
            aria-controls="drawer"
            aria-expanded="false"
            aria-label="Open menu"
          >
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

      <div className="drawer" id="drawer" aria-label="Menu">
        <div className="drawer__scrim" data-drawer-close=""></div>
        <div className="drawer__panel" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="drawer__top">
            <Link className="logo" href="/a">
              <img src="/img/2022/12/gpa-logo.png" alt="" width="38" height="41" />
              <span className="logo__text">
                <span className="logo__name">
                  Green <span>Peru</span> Adventures
                </span>
              </span>
            </Link>{" "}
            <button className="burger" type="button" data-drawer-close="" aria-label="Close menu">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <ul className="drawer__nav">
            <li>
              <Link href="/a">Home</Link>
            </li>
            <li>
              <Link href="/a/who-we-are">Who We Are</Link>
            </li>
            <li>
              <Link href="/a/why-with-us">Why with Us</Link>
            </li>
            <li>
              <details>
                <summary>
                  Tours{" "}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>
                <div className="drawer__sub">
                  <div>
                    <h4>Machu Picchu</h4>
                    <Link href="/a/tours#inca-trail">Inca Trails to Machu Picchu</Link>{" "}
                    <Link href="/a/tours#machu-picchu-treks">Alternative Treks, Train &amp; Combined</Link>
                  </div>
                  <div>
                    <h4>Around Cusco</h4>
                    <Link href="/a/tours#cusco">Classic, Adventure &amp; 1 Day Treks</Link>
                  </div>
                  <div>
                    <h4>Beyond Cusco</h4>
                    <Link href="/a/tours#beyond-cusco">Arequipa, Puno, Nazca, Amazon &amp; Bolivia</Link>
                  </div>
                  <Link className="link-arrow" href="/a/tours">
                    View all tours{" "}
                    <svg
                      className="i-arrow"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </details>
            </li>
            <li>
              <Link href="/a/information-about-peru">Information About Peru</Link>
            </li>
            <li>
              <Link href="/a/contact">Contact Us</Link>
            </li>
            <li>
              <Link href="/a/blog">Blog</Link>
            </li>
          </ul>
          <div className="drawer__foot">
            <Link className="btn btn--block" href="/a/contact">
              Plan Your Trip
            </Link>{" "}
            <a className="btn btn--wa btn--block" href="https://wa.me/51993365936" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.4-8.4Z" />
              </svg>{" "}
              WhatsApp +51 993 365 936
            </a>
            <p>info@greenperuadventures.com</p>
          </div>
        </div>
      </div>
    </>
  );
}
