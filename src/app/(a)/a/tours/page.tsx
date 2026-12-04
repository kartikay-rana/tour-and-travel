import Link from "next/link";
import type { Metadata } from "next";
import Cta from "@/designs/a/Cta";

export const metadata: Metadata = {
  title: "Peru Tours & Trips",
  description:
    "Inca Trail and alternative treks to Machu Picchu, day adventures around Cusco, and extension tours to Arequipa, Lake Titicaca, Nazca and the Amazon.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <img src="/img/2025/01/Machu-Picchu-.jpg" alt="" fetchPriority="high" />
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
            <span>Tours</span>
          </nav>
          <span className="eyebrow">Peru tours &amp; trips</span>
          <h1>Explore Peru’s wonders</h1>
          <p>
            From Inca trails to Amazon expeditions — every tour can be tailored to your dates, pace and travel style.
          </p>
        </div>
      </section>

      <nav className="cat-nav" aria-label="Tour categories">
        <div className="container">
          <a className="pill" href="#machu-picchu-treks">
            Machu Picchu Treks
          </a>{" "}
          <a className="pill" href="#inca-trail">
            Inca Trail
          </a>{" "}
          <a className="pill" href="#cusco">
            Around Cusco
          </a>{" "}
          <a className="pill" href="#beyond-cusco">
            Beyond Cusco
          </a>
        </div>
      </nav>

      <section className="section">
        <div className="container">
          <div className="tour-group" id="machu-picchu-treks">
            <div className="tour-group__head reveal">
              <div>
                <span className="eyebrow">Machu Picchu</span>
                <h2>Alternative treks to Machu Picchu</h2>
                <p>
                  Quieter routes through Andean communities, high passes and cloud forest — all ending with a guided
                  visit to Machu Picchu.
                </p>
              </div>
            </div>
            <div className="grid grid--4">
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2025/05/Salkantay-Trek.jpg"
                    alt="Salkantay Trek to Machu Picchu"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    5 Days / 4 Nights
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Alternative trek</span>
                  <h3>
                    <Link href="/a/tours/salkantay-trek">Salkantay Trek to Machu Picchu</Link>
                  </h3>
                  <p>Snowy passes up to 4,600 m, Humantay Lagoon, cloud forest and jungle.</p>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>780
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2025/01/Inca-junge-trail-abi.jpg"
                    alt="Inca Jungle Trail to Machu Picchu"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    4 Days / 3 Nights
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Bike &amp; hike</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/inca-jungle-trail-to-machu-picchu-in-4-days-and-3-nights/">
                      Inca Jungle Trail to Machu Picchu
                    </a>
                  </h3>
                  <p>Downhill biking and jungle trekking — operated by us, year-round departures.</p>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>560
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2018/10/facebook.2.jpg"
                    alt="Llama Lares Trek to Machu Picchu"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    4 Days / 3 Nights
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Culture trek</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/llama-lares-trek-to-machu-picchu-4-days-3-nights/">
                      Llama Lares Trek to Machu Picchu
                    </a>
                  </h3>
                  <p>Hike with carrier llamas and llama breeders on ancient Inca paths.</p>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>760
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2025/01/lares-valley-trail.jpg"
                    alt="Lares Valley Trek to Machu Picchu"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    4 Days / 3 Nights
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Culture trek</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/lares-valley-trek-to-machu-picchu-4-days-3-nights/">
                      Lares Valley Trek to Machu Picchu
                    </a>
                  </h3>
                  <p>Shepherd communities, Lares hot springs and glacial lagoons.</p>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>740
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
            </div>
            <div className="cat-tiles" style={{ marginTop: "28px" }}>
              <a className="cat-tile" href="https://www.greenperuadventures.com/types/train-to-machu-picchu/">
                <img src="/img/2017/06/tour-to-machu-picchu-2-days-01.jpg" alt="" loading="lazy" />
                <div>
                  <strong>Tours by Train to Machu Picchu</strong>
                  <span>Visit Machu Picchu without the trek</span>
                </div>
              </a>
              <a className="cat-tile" href="https://www.greenperuadventures.com/types/combined-tours-to-machu-picchu/">
                <img src="/img/2016/05/paragliding-sacred-valley.jpg" alt="" loading="lazy" />
                <div>
                  <strong>Combined Tours to Machu Picchu</strong>
                  <span>Machu Picchu plus more of Cusco</span>
                </div>
              </a>
              <a className="cat-tile" href="https://www.greenperuadventures.com/types/adventure-treks/">
                <img src="/img/2016/05/choquequirao-trek-4-days.jpg" alt="" loading="lazy" />
                <div>
                  <strong>Treks in Cusco</strong>
                  <span>Multi-day treks in the region</span>
                </div>
              </a>
            </div>
          </div>
          <div className="tour-group" id="inca-trail">
            <div className="tour-group__head reveal">
              <div>
                <span className="eyebrow">The original route</span>
                <h2>Inca Trails to Machu Picchu</h2>
                <p>
                  One of the most iconic trekking routes in the world — ancient Inca pathways, cloud forests, mountain
                  passes and archaeological sites on the way to the sacred citadel.
                </p>
              </div>
            </div>
            <div className="grid grid--3">
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2016/05/classic-inca-trail-4-days.jpg"
                    alt="Classic Inca Trail to Machu Picchu"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    4 Days / 3 Nights
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Inca Trail</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/classic-inca-trail-to-machu-picchu-4-days-3-nights/">
                      Classic Inca Trail to Machu Picchu
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>890
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2016/05/short-inca-trail-machu-picchu-2-day.jpg"
                    alt="Short Classic Inca Trail to Machu Picchu"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    2 Days / 1 Night
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Inca Trail</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/short-classic-inca-trail-to-machu-picchu-2-days-1-night/">
                      Short Classic Inca Trail to Machu Picchu
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>580
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2016/05/patallacta-peru.jpg"
                    alt="Original Inca Amazon Trail to Machu Picchu"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    4 Days / 3 Nights
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Inca Trail</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/original-inca-amazon-trail-to-machu-picchu-4-days-3-nights/">
                      Original Inca Amazon Trail to Machu Picchu
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>660
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
            </div>
          </div>
          <div className="tour-group" id="cusco">
            <div className="tour-group__head reveal">
              <div>
                <span className="eyebrow">Around Cusco</span>
                <h2>Day tours &amp; adventures around Cusco</h2>
                <p>
                  Make the most of your time in Cusco and the Sacred Valley — on foot, by bike, on horseback or in the
                  air.
                </p>
              </div>
            </div>
            <div className="grid grid--3">
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2023/09/inti-punku-1.jpg"
                    alt="Full Day Hiking to the Sun Gate (Inti Punku)"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    Full day
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">1 day trek</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/inti-punku-hike/">
                      Full Day Hiking to the Sun Gate (Inti Punku)
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>200
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2016/05/paragliding-sacred-valley.jpg"
                    alt="Paragliding Tandem Flight over the Sacred Valley"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Adventure</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/paragliding-tandem-flight-over-the-sacred-valley/">
                      Paragliding Tandem Flight over the Sacred Valley
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>130
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2016/05/maras-moray-bike-1-day.jpg"
                    alt="Full Day Mountain Bike Tour to Maras and Moray"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    Full day
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Adventure</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/mountain-bike-1-day-to-maras-and-moray/">
                      Full Day Mountain Bike Tour to Maras and Moray
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>100
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2016/05/horse-riding-cusco.jpg"
                    alt="Horseback Riding Around Cusco"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    4 hours
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Adventure</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/horse-back-riding-around-cusco-4-hrs/">
                      Horseback Riding Around Cusco
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>70
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2018/06/34436367_10156232024997534_3306996514361966592_n.jpg"
                    alt="Full Day Fishing Tour at Quinsa Cocha"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    Full day
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Adventure</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/full-day-fishing-tour-at-quinsa-cocha/">
                      Full Day Fishing Tour at Quinsa Cocha
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>200
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
            </div>
            <div className="cat-tiles" style={{ marginTop: "28px" }}>
              <a className="cat-tile" href="https://www.greenperuadventures.com/types/classic-tours-cusco/">
                <img src="/img/2023/09/cusco-peru.jpg" alt="" loading="lazy" />
                <div>
                  <strong>Classic Tours Around Cusco</strong>
                  <span>City and Sacred Valley classics</span>
                </div>
              </a>
              <a className="cat-tile" href="https://www.greenperuadventures.com/types/adventure-1-day-trek-in-cusco/">
                <img src="/img/2017/06/rainbow-mountain-peru.jpg" alt="" loading="lazy" />
                <div>
                  <strong>1 Day Treks in Cusco</strong>
                  <span>Day hikes from Cusco</span>
                </div>
              </a>
              <a className="cat-tile" href="https://www.greenperuadventures.com/types/adventure-tours/">
                <img src="/img/2016/05/rafting-urubamba-river-1-day.jpg" alt="" loading="lazy" />
                <div>
                  <strong>Adventure Tours Around Cusco</strong>
                  <span>Biking, rafting, riding &amp; more</span>
                </div>
              </a>
            </div>
          </div>
          <div className="tour-group" id="beyond-cusco">
            <div className="tour-group__head reveal">
              <div>
                <span className="eyebrow">Beyond Cusco</span>
                <h2>Extension tours across Peru</h2>
                <p>
                  Combine your Machu Picchu trip with the canyons of Arequipa, Lake Titicaca, the coast and the Amazon.
                </p>
              </div>
            </div>
            <div className="grid grid--3">
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2018/05/Colca-Arequipa-Puno-3D.jpg"
                    alt="Colca Canyon Tour from Arequipa to Puno"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    3 Days / 2 Nights
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Arequipa &amp; Colca</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/traditional-colca-canyon-tour-from-arequipa-to-puno-3-days-2-nights/">
                      Colca Canyon Tour from Arequipa to Puno
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>300
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2018/05/Colca-3D-Puno-a-Arequipa.jpg"
                    alt="Colca Canyon Tour from Puno to Arequipa"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    3 Days / 2 Nights
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Arequipa &amp; Colca</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/traditional-colca-canyon-tour-from-puno-to-arequipa-3-days-2-nights/">
                      Colca Canyon Tour from Puno to Arequipa
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>300
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2018/10/Giardino-Hike-Pictures-2.jpg"
                    alt="Colca Canyon from Arequipa – Puno – Cusco"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    4 Days / 3 Nights
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Arequipa &amp; Colca</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/colca-canyon-from-arequipa-puno-cusco-4-days-3-nights/">
                      Colca Canyon from Arequipa – Puno – Cusco
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>425
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2018/10/Giardino-Hike-Pictures-4.jpg"
                    alt="Colca Canyon Trek (Private)"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    3 Days / 2 Nights
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Trek</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/colca-canyon-trek-3-days-2-nights-private/">
                      Colca Canyon Trek (Private)
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>550
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2018/10/manu.jpg"
                    alt="Expedition to the Manu Cultural Zone"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                  <span className="badge">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>{" "}
                    5 Days / 4 Nights
                  </span>
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Amazon</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/expedition-to-the-manu-cultural-zone-5-days-4-nights/">
                      Expedition to the Manu Cultural Zone
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>790
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
              <article className="tour-card reveal">
                <div className="tour-card__media">
                  <img
                    src="/img/2018/12/ballestas.jpg"
                    alt="Ballestas Islands Tour"
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                </div>
                <div className="tour-card__body">
                  <span className="tour-card__cat">Coast</span>
                  <h3>
                    <a href="https://www.greenperuadventures.com/tour/ballestas-islands-tour/">
                      Ballestas Islands Tour
                    </a>
                  </h3>
                  <div className="tour-card__foot">
                    <div className="price">
                      <small>From</small>
                      <strong>
                        <sup>US$</sup>50
                      </strong>
                    </div>
                    <span className="tour-card__go">
                      Explore tour{" "}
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
                </div>
              </article>
            </div>
            <div className="cat-tiles" style={{ marginTop: "28px" }}>
              <a className="cat-tile" href="https://www.greenperuadventures.com/types/tour-to-arequipa/">
                <img src="/img/2016/05/arequipa-colca-canyon-3-days.jpg" alt="" loading="lazy" />
                <div>
                  <strong>Tour to Arequipa &amp; Colca Canyon</strong>
                  <span>Extension</span>
                </div>
              </a>
              <a className="cat-tile" href="https://www.greenperuadventures.com/types/tour-puno/">
                <img src="/img/2016/05/titicaca-lake-3-days.jpg" alt="" loading="lazy" />
                <div>
                  <strong>Tour to Puno</strong>
                  <span>Lake Titicaca</span>
                </div>
              </a>
              <a className="cat-tile" href="https://www.greenperuadventures.com/types/tour-to-nazca-and-lima/">
                <img src="/img/2016/05/nazca-peru.jpg" alt="" loading="lazy" />
                <div>
                  <strong>Tour to Nazca &amp; Lima</strong>
                  <span>Extension</span>
                </div>
              </a>
              <a className="cat-tile" href="https://www.greenperuadventures.com/types/jungle-expedition/">
                <img src="/img/2016/06/cocha_perdida_1.jpg" alt="" loading="lazy" />
                <div>
                  <strong>Ecotourism in Puerto Maldonado</strong>
                  <span>Jungle expedition</span>
                </div>
              </a>
              <a className="cat-tile" href="https://www.greenperuadventures.com/types/manu-reserve/">
                <img src="/img/2016/05/manu-peru-3-days.jpg" alt="" loading="lazy" />
                <div>
                  <strong>Manu Biosphere Reserve</strong>
                  <span>Amazon</span>
                </div>
              </a>
              <a className="cat-tile" href="https://www.greenperuadventures.com/types/tour-packages/">
                <img src="/img/2016/05/lima-peru-16-days.jpg" alt="" loading="lazy" />
                <div>
                  <strong>Peru &amp; Bolivia Packages</strong>
                  <span>Multi-day tour packages</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <span className="eyebrow">Tailor-made travel</span>
              <h2>Don’t see exactly what you want?</h2>
              <p className="lead">
                We offer half-day tours to multi-city journeys throughout Peru and parts of Bolivia — and we can also
                book your airline, train and bus tickets.
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "24px" }}>
                <Link className="btn" href="/a/contact">
                  Plan a custom trip{" "}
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
                <a
                  className="btn btn--outline"
                  href="https://www.greenperuadventures.com/our-availabilities-and-departure-dates/"
                >
                  Departure dates
                </a>
              </div>
            </div>
            <div className="quote-block reveal">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M9.6 6C6.1 7.3 4 10.2 4 13.9V18h6v-6H7c0-2.3 1.3-4 3.4-4.7L9.6 6Zm10 0C16.1 7.3 14 10.2 14 13.9V18h6v-6h-3c0-2.3 1.3-4 3.4-4.7L19.6 6Z" />
              </svg>
              <p>
                “My sister recently organized our trip to Peru with Roland, and it was absolutely fantastic. He dotted
                all the i’s and crossed all the t’s, making the whole experience seamless.”
              </p>
              <cite>Renee B — Tripadvisor review</cite>
            </div>
          </div>
        </div>
      </section>
      <div style={{ height: "var(--section)" }}></div>
      <Cta />
    </>
  );
}
