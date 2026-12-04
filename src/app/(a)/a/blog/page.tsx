import Link from "next/link";
import type { Metadata } from "next";
import Cta from "@/designs/a/Cta";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Travel tips and trek guides from our team in Cusco: Salkantay, Lares, Inca Jungle and the Inca Trail to Machu Picchu.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <img src="/img/2025/05/Salkantay-Trek.jpg" alt="" fetchPriority="high" />
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/a">Home</Link>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 6 6 6-6 6" />
            </svg>
            <span>Blog</span>
          </nav>
          <span className="eyebrow">Blog</span>
          <h1>Stories &amp; tips from the trail</h1>
          <p>Trek guides, preparation tips and travel inspiration from our team in Cusco.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <nav className="subcats" style={{ margin: "0 0 40px" }} aria-label="Blog categories">
            <span>Categories:</span>
            <a className="pill" href="#">
              All
            </a>
            <a className="pill" href="https://www.greenperuadventures.com/category/guides/">
              Guides
            </a>
            <a className="pill" href="https://www.greenperuadventures.com/category/travel/">
              Travel
            </a>
          </nav>
          <article className="post-feature reveal">
            <div className="post-feature__media">
              <img src="/img/2025/01/WhatsApp-Image-2025-02-05-at-9.31.26-PM-1024x768.jpeg" alt="" loading="lazy" />
            </div>
            <div className="post-feature__body">
              <div className="post-card__meta" style={{ color: "rgba(255,255,255,.6)" }}>
                <b style={{ color: "#A8D58F" }}>Latest · Guides</b>
                <span>15 Aug</span>
              </div>
              <h2>
                <a href="https://www.greenperuadventures.com/buy-best-affordable-inca-jungle-trek/">
                  Hidden Gems Along the Inca Jungle Trek You Won’t Find in Guides
                </a>
              </h2>
              <p>The Inca Jungle trek is popular for its adrenaline-pumping activities…</p>
              <span className="link-arrow">
                Read article{" "}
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
              </span>
            </div>
          </article>
          <div className="grid grid--3">
            <article className="post-card reveal">
              <div className="post-card__media">
                <img src="/img/2025/01/lares-1024x766.jpg" alt="" loading="lazy" />
              </div>
              <div className="post-card__body">
                <div className="post-card__meta">
                  <b>Treks</b>
                  <span>11 Aug</span>
                </div>
                <h3>
                  <a href="https://www.greenperuadventures.com/eco-friendly-lares-trek-to-machu-picchu/">
                    Lares Trek to Machu Picchu: A Journey to Treasure Culture and Mountains
                  </a>
                </h3>
                <p>Looking for an off-the-beaten-path to Machu Picchu, the Lares trek…</p>
                <span className="link-arrow">
                  Read more{" "}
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
                </span>
              </div>
            </article>
            <article className="post-card reveal">
              <div className="post-card__media">
                <img src="/img/2025/05/Salkantay-Trek-1024x682.jpg" alt="" loading="lazy" />
              </div>
              <div className="post-card__body">
                <div className="post-card__meta">
                  <b>Travel</b>
                  <span>09 May</span>
                </div>
                <h3>
                  <a href="https://www.greenperuadventures.com/how-to-prepare-for-the-salkantay-trek-to-machu-picchu-tips-itinerary/">
                    How to Prepare for the Salkantay Trek to Machu Picchu: Tips &amp; Itinerary
                  </a>
                </h3>
                <p>Embarking on the Salkantay Trek to Machu Picchu is more…</p>
                <span className="link-arrow">
                  Read more{" "}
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
                </span>
              </div>
            </article>
            <article className="post-card reveal">
              <div className="post-card__media">
                <img src="/img/2012/11/machu-picchu-peru-1.jpg" alt="" loading="lazy" />
              </div>
              <div className="post-card__body">
                <div className="post-card__meta">
                  <b>Travel</b>
                  <span>31 Oct</span>
                </div>
                <h3>
                  <a href="https://www.greenperuadventures.com/top-6-tips-enjoy-inca-trail-machu-picchu-peru/">
                    Top 6 Tips to Enjoy the Inca Trail to Machu Picchu
                  </a>
                </h3>
                <p>If you are keen to explore culture and diversity of…</p>
                <span className="link-arrow">
                  Read more{" "}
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
                </span>
              </div>
            </article>
            <article className="post-card reveal">
              <div className="post-card__media">
                <img src="/img/2016/05/classic-inca-trail-4-days.jpg" alt="" loading="lazy" />
              </div>
              <div className="post-card__body">
                <div className="post-card__meta">
                  <b>Travel</b>
                  <span>28 Oct</span>
                </div>
                <h3>
                  <a href="https://www.greenperuadventures.com/machu-picchu-hiking-tours-book-top-rated-tours-visitor/">
                    Machu Picchu Hiking Tours — Book Top Rated Tours
                  </a>
                </h3>
                <p>As one of the most spectacular destinations that you need…</p>
                <span className="link-arrow">
                  Read more{" "}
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
                </span>
              </div>
            </article>
            <article className="post-card reveal">
              <div className="post-card__media">
                <img src="/img/2016/05/lares-trek-7-days.jpg" alt="" loading="lazy" />
              </div>
              <div className="post-card__body">
                <div className="post-card__meta">
                  <b>Travel</b>
                  <span>07 Sep</span>
                </div>
                <h3>
                  <a href="https://www.greenperuadventures.com/crisp-effective-guide-travel-machu-picchu/">
                    Your Crisp and Effective Guide for Travel to Machu Picchu
                  </a>
                </h3>
                <p>Your heart might be yearning for a surreal tour experience…</p>
                <span className="link-arrow">
                  Read more{" "}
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
                </span>
              </div>
            </article>
            <article className="post-card reveal">
              <div className="post-card__media">
                <img src="/img/2016/05/lares-trek-4-days-1.jpg" alt="" loading="lazy" />
              </div>
              <div className="post-card__body">
                <div className="post-card__meta">
                  <b>Guides</b>
                  <span>05 Jul</span>
                </div>
                <h3>
                  <a href="https://www.greenperuadventures.com/planning-unforgettable-trip-machu-picchu-peru-must-visit/">
                    Planning an Unforgettable Trip to Machu Picchu in Peru: A Must-Visit!
                  </a>
                </h3>
                <p>It’s vacation season, a period of pleasure, relaxation, and amusement…</p>
                <span className="link-arrow">
                  Read more{" "}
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
                </span>
              </div>
            </article>
            <article className="post-card reveal">
              <div className="post-card__media">
                <img src="/img/2017/06/salkantya-trek-5-days.jpg" alt="" loading="lazy" />
              </div>
              <div className="post-card__body">
                <div className="post-card__meta">
                  <b>Treks</b>
                  <span>08 Jun</span>
                </div>
                <h3>
                  <a href="https://www.greenperuadventures.com/enjoy-mesmerizing-salkantay-trek-machu-picchu-unforgettable-experience/">
                    Enjoy the Mesmerizing Salkantay Trek to Machu Picchu
                  </a>
                </h3>
                <p>Since 1983, Machu Picchu is in the list of UNESCO…</p>
                <span className="link-arrow">
                  Read more{" "}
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
                </span>
              </div>
            </article>
            <article className="post-card reveal">
              <div className="post-card__media">
                <img src="/img/2016/05/arequipa-colca-canyon-3-days.jpg" alt="" loading="lazy" />
              </div>
              <div className="post-card__body">
                <div className="post-card__meta">
                  <b>Travel</b>
                  <span>06 Jun</span>
                </div>
                <h3>
                  <a href="https://www.greenperuadventures.com/10-days-travel-peru-adventures-tours/">
                    10 Days Travel to Peru: Adventure Tours
                  </a>
                </h3>
                <p>Peru is such a tourist destination that cannot be completed…</p>
                <span className="link-arrow">
                  Read more{" "}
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
                </span>
              </div>
            </article>
            <article className="post-card reveal">
              <div className="post-card__media">
                <img src="/img/2018/10/facebook.2.jpg" alt="" loading="lazy" />
              </div>
              <div className="post-card__body">
                <div className="post-card__meta">
                  <b>Treks</b>
                  <span>05 May</span>
                </div>
                <h3>
                  <a href="https://www.greenperuadventures.com/plan-lares-trek-machu-picchu-4-days-3-nights/">
                    Plan a Lares Trek to Machu Picchu (4 Days / 3 Nights)
                  </a>
                </h3>
                <p>The Inca Trail to Machu Picchu is perhaps the most…</p>
                <span className="link-arrow">
                  Read more{" "}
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
                </span>
              </div>
            </article>
          </div>
          <nav className="pager" aria-label="Pagination">
            <span aria-current="page">1</span>
            <a href="https://www.greenperuadventures.com/blog/page/2/">2</a>
          </nav>
        </div>
      </section>
      <Cta />
    </>
  );
}
