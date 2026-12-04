import Link from "next/link";
import type { Metadata } from "next";
import CtaBand from "@/designs/c/CtaBand";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Travel tips and trek guides from our team in Cusco: Salkantay, Lares, Inca Jungle and the Inca Trail to Machu Picchu.",
};

export default function Page() {
  return (
    <>
      <section className="phero">
        <img src="/img/2025/05/Salkantay-Trek.jpg" alt="" fetchPriority="high" />
        <div className="wrap">
          <div className="crumb">
            <Link href="/c">Home</Link> / Blog
          </div>
          <span className="eyebrow">Blog</span>
          <h1>Stories &amp; tips from the trail</h1>
          <p>Trek guides, preparation tips and travel inspiration from our team in Cusco.</p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <a className="pfeat" href="https://www.greenperuadventures.com/buy-best-affordable-inca-jungle-trek/">
            <div className="pfeat__img">
              <img src="/img/2025/01/WhatsApp-Image-2025-02-05-at-9.31.26-PM-1024x768.jpeg" alt="" loading="lazy" />
            </div>
            <div className="pfeat__b">
              <small>Latest · Guides · 15 Aug</small>
              <h2>Hidden Gems Along the Inca Jungle Trek You Won’t Find in Guides</h2>
              <p>The Inca Jungle trek is popular for its adrenaline-pumping activities…</p>
              <span className="tc__go">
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
          </a>
          <div className="pgrid">
            <a className="post" href="https://www.greenperuadventures.com/eco-friendly-lares-trek-to-machu-picchu/">
              <div className="post__img">
                <img src="/img/2025/01/lares-1024x766.jpg" alt="" loading="lazy" />
              </div>
              <small>Treks · 11 Aug</small>
              <h3>Lares Trek to Machu Picchu: A Journey to Treasure Culture and Mountains</h3>
              <p>Looking for an off-the-beaten-path to Machu Picchu, the Lares trek…</p>
            </a>
            <a
              className="post"
              href="https://www.greenperuadventures.com/how-to-prepare-for-the-salkantay-trek-to-machu-picchu-tips-itinerary/"
            >
              <div className="post__img">
                <img src="/img/2025/05/Salkantay-Trek-1024x682.jpg" alt="" loading="lazy" />
              </div>
              <small>Travel · 09 May</small>
              <h3>How to Prepare for the Salkantay Trek to Machu Picchu: Tips &amp; Itinerary</h3>
              <p>Embarking on the Salkantay Trek to Machu Picchu is more…</p>
            </a>
            <a
              className="post"
              href="https://www.greenperuadventures.com/top-6-tips-enjoy-inca-trail-machu-picchu-peru/"
            >
              <div className="post__img">
                <img src="/img/2012/11/machu-picchu-peru-1.jpg" alt="" loading="lazy" />
              </div>
              <small>Travel · 31 Oct</small>
              <h3>Top 6 Tips to Enjoy the Inca Trail to Machu Picchu</h3>
              <p>If you are keen to explore culture and diversity of…</p>
            </a>
            <a
              className="post"
              href="https://www.greenperuadventures.com/machu-picchu-hiking-tours-book-top-rated-tours-visitor/"
            >
              <div className="post__img">
                <img src="/img/2016/05/classic-inca-trail-4-days.jpg" alt="" loading="lazy" />
              </div>
              <small>Travel · 28 Oct</small>
              <h3>Machu Picchu Hiking Tours — Book Top Rated Tours</h3>
              <p>As one of the most spectacular destinations that you need…</p>
            </a>
            <a className="post" href="https://www.greenperuadventures.com/crisp-effective-guide-travel-machu-picchu/">
              <div className="post__img">
                <img src="/img/2016/05/lares-trek-7-days.jpg" alt="" loading="lazy" />
              </div>
              <small>Travel · 07 Sep</small>
              <h3>Your Crisp and Effective Guide for Travel to Machu Picchu</h3>
              <p>Your heart might be yearning for a surreal tour experience…</p>
            </a>
            <a
              className="post"
              href="https://www.greenperuadventures.com/planning-unforgettable-trip-machu-picchu-peru-must-visit/"
            >
              <div className="post__img">
                <img src="/img/2016/05/lares-trek-4-days-1.jpg" alt="" loading="lazy" />
              </div>
              <small>Guides · 05 Jul</small>
              <h3>Planning an Unforgettable Trip to Machu Picchu in Peru: A Must-Visit!</h3>
              <p>It’s vacation season, a period of pleasure, relaxation, and amusement…</p>
            </a>
            <a
              className="post"
              href="https://www.greenperuadventures.com/enjoy-mesmerizing-salkantay-trek-machu-picchu-unforgettable-experience/"
            >
              <div className="post__img">
                <img src="/img/2017/06/salkantya-trek-5-days.jpg" alt="" loading="lazy" />
              </div>
              <small>Treks · 08 Jun</small>
              <h3>Enjoy the Mesmerizing Salkantay Trek to Machu Picchu</h3>
              <p>Since 1983, Machu Picchu is in the list of UNESCO…</p>
            </a>
            <a className="post" href="https://www.greenperuadventures.com/10-days-travel-peru-adventures-tours/">
              <div className="post__img">
                <img src="/img/2016/05/arequipa-colca-canyon-3-days.jpg" alt="" loading="lazy" />
              </div>
              <small>Travel · 06 Jun</small>
              <h3>10 Days Travel to Peru: Adventure Tours</h3>
              <p>Peru is such a tourist destination that cannot be completed…</p>
            </a>
            <a
              className="post"
              href="https://www.greenperuadventures.com/plan-lares-trek-machu-picchu-4-days-3-nights/"
            >
              <div className="post__img">
                <img src="/img/2018/10/facebook.2.jpg" alt="" loading="lazy" />
              </div>
              <small>Treks · 05 May</small>
              <h3>Plan a Lares Trek to Machu Picchu (4 Days / 3 Nights)</h3>
              <p>The Inca Trail to Machu Picchu is perhaps the most…</p>
            </a>
          </div>
          <p className="more-posts">
            <a className="btn btn--soft" href="https://www.greenperuadventures.com/blog/page/2/">
              Older posts{" "}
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
            </a>
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
