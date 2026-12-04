import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  description:
    "Adventure treks to Machu Picchu and holiday tours all over Peru, planned and guided by a local team in Cusco since 2011.",
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="ta-pill">
              <b>Excellent</b> on Tripadvisor · based on 94 reviews
            </span>
            <h1>
              Machu Picchu adventures, <span>planned by locals</span> in Cusco
            </h1>
            <p>
              Adventure treks to Machu Picchu and holiday tours all over Peru — every trip can be tailored to your
              dates, pace and travel style.
            </p>
            <div className="hero__cta">
              <a className="btn" href="#tours">
                Explore Tours{" "}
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
              </a>{" "}
              <a className="btn btn--wa" href="https://wa.me/51993365936">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.4-8.4Z" />
                </svg>{" "}
                Plan on WhatsApp
              </a>
            </div>
            <ul className="hero__ticks">
              <li>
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
                  <path d="m8 12 3 3 5-6" />
                </svg>{" "}
                Guaranteed departures
              </li>
              <li>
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
                  <path d="m8 12 3 3 5-6" />
                </svg>{" "}
                24-hour emergency support
              </li>
              <li>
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
                  <path d="m8 12 3 3 5-6" />
                </svg>{" "}
                Free Cusco walking tour on request
              </li>
            </ul>
          </div>
          <div className="collage">
            <figure>
              <img src="/img/2025/01/Machu-Picchu-.jpg" alt="Machu Picchu" fetchPriority="high" />
            </figure>
            <figure>
              <img src="/img/2025/05/Salkantay-Trek.jpg" alt="Humantay Lagoon on the Salkantay Trek" />
            </figure>
            <figure>
              <img src="/img/2018/10/facebook.2.jpg" alt="Llamas on the Lares trek" />
            </figure>
            <Link className="float" href="/c/tours/salkantay-trek">
              <img src="/img/2025/05/salkantay-mountain.jpg" alt="" />
              <div>
                <small>5 days · Alternative trek</small>
                <b>Salkantay Trek to Machu Picchu</b>
                <span>from US$780</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="sec" id="tours">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="tag">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m8 3 4 8 5-5 5 15H2L8 3Z" />
                </svg>{" "}
                Machu Picchu treks
              </span>
              <h2>Choose your way to Machu Picchu</h2>
              <p className="lead">
                The original Inca Trail or a quieter alternative route — all with professional local guides.
              </p>
            </div>
            <Link className="btn btn--soft" href="/c/tours">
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
          <div className="cards">
            <article className="card">
              <div className="card__img">
                <img src="/img/2025/05/Salkantay-Trek.jpg" alt="Salkantay Trek" loading="lazy" />
                <span className="card__cat">Alternative trek</span>
              </div>
              <div className="card__body">
                <h3>
                  <Link href="/c/tours/salkantay-trek">Salkantay Trek to Machu Picchu</Link>
                </h3>
                <p>Snowy passes up to 4,600 m, Humantay Lagoon, cloud forest and jungle.</p>
                <div className="card__meta">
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
                </div>
                <div className="card__foot">
                  <div>
                    <small>From</small>
                    <strong>US$780</strong>
                  </div>
                  <span className="card__go">
                    View tour{" "}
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
            <article className="card">
              <div className="card__img">
                <img src="/img/2016/05/classic-inca-trail-4-days.jpg" alt="Classic Inca Trail" loading="lazy" />
                <span className="card__cat">Inca Trail</span>
              </div>
              <div className="card__body">
                <h3>
                  <a href="https://www.greenperuadventures.com/tour/classic-inca-trail-to-machu-picchu-4-days-3-nights/">
                    Classic Inca Trail to Machu Picchu
                  </a>
                </h3>
                <p>The legendary route: ancient Inca paths, mountain passes and archaeological sites.</p>
                <div className="card__meta">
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
                </div>
                <div className="card__foot">
                  <div>
                    <small>From</small>
                    <strong>US$890</strong>
                  </div>
                  <span className="card__go">
                    View tour{" "}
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
            <article className="card">
              <div className="card__img">
                <img src="/img/2025/01/Inca-junge-trail-abi.jpg" alt="Inca Jungle Trail" loading="lazy" />
                <span className="card__cat">Bike &amp; hike</span>
              </div>
              <div className="card__body">
                <h3>
                  <a href="https://www.greenperuadventures.com/tour/inca-jungle-trail-to-machu-picchu-in-4-days-and-3-nights/">
                    Inca Jungle Trail to Machu Picchu
                  </a>
                </h3>
                <p>Downhill biking and jungle trekking — operated by us, with year-round departures.</p>
                <div className="card__meta">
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
                </div>
                <div className="card__foot">
                  <div>
                    <small>From</small>
                    <strong>US$560</strong>
                  </div>
                  <span className="card__go">
                    View tour{" "}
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
            <article className="card">
              <div className="card__img">
                <img src="/img/2018/10/facebook.2.jpg" alt="Llama Lares Trek" loading="lazy" />
                <span className="card__cat">Culture trek</span>
              </div>
              <div className="card__body">
                <h3>
                  <a href="https://www.greenperuadventures.com/tour/llama-lares-trek-to-machu-picchu-4-days-3-nights/">
                    Llama Lares Trek to Machu Picchu
                  </a>
                </h3>
                <p>Hike ancient Inca paths with carrier llamas and llama breeders.</p>
                <div className="card__meta">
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
                </div>
                <div className="card__foot">
                  <div>
                    <small>From</small>
                    <strong>US$760</strong>
                  </div>
                  <span className="card__go">
                    View tour{" "}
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
            <article className="card">
              <div className="card__img">
                <img src="/img/2025/01/lares-valley-trail.jpg" alt="Lares Valley Trek" loading="lazy" />
                <span className="card__cat">Culture trek</span>
              </div>
              <div className="card__body">
                <h3>
                  <a href="https://www.greenperuadventures.com/tour/lares-valley-trek-to-machu-picchu-4-days-3-nights/">
                    Lares Valley Trek to Machu Picchu
                  </a>
                </h3>
                <p>Shepherd communities, Lares hot springs and glacial lagoons.</p>
                <div className="card__meta">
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
                </div>
                <div className="card__foot">
                  <div>
                    <small>From</small>
                    <strong>US$740</strong>
                  </div>
                  <span className="card__go">
                    View tour{" "}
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
            <article className="card">
              <div className="card__img">
                <img src="/img/2016/05/short-inca-trail-machu-picchu-2-day.jpg" alt="Short Inca Trail" loading="lazy" />
                <span className="card__cat">Inca Trail</span>
              </div>
              <div className="card__body">
                <h3>
                  <a href="https://www.greenperuadventures.com/tour/short-classic-inca-trail-to-machu-picchu-2-days-1-night/">
                    Short Classic Inca Trail to Machu Picchu
                  </a>
                </h3>
                <p>A shorter way to walk the historic Inca Trail to Machu Picchu.</p>
                <div className="card__meta">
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
                </div>
                <div className="card__foot">
                  <div>
                    <small>From</small>
                    <strong>US$580</strong>
                  </div>
                  <span className="card__go">
                    View tour{" "}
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
      </section>

      <section className="sec mint">
        <div className="wrap">
          <div className="head" style={{ justifyContent: "center", textAlign: "center" }}>
            <div>
              <span className="tag">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>{" "}
                Easy booking
              </span>
              <h2>Booking your trip is simple</h2>
            </div>
          </div>
          <div className="steps">
            <div className="step">
              <div className="step__ico">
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
                  <path d="m16.2 7.8-2.1 6.4-6.4 2.1 2.1-6.4 6.4-2.1Z" />
                </svg>
              </div>
              <h3>Choose your tour</h3>
              <p>Pick a trek or tour — or tell us what you have in mind and we’ll tailor it.</p>
            </div>
            <div className="step">
              <div className="step__ico">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.4-8.4Z" />
                </svg>
              </div>
              <h3>Talk to our team</h3>
              <p>Ask anything by WhatsApp, phone or email. We can also book flights, trains and buses.</p>
            </div>
            <div className="step">
              <div className="step__ico">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3>Confirm with a deposit</h3>
              <p>A 60% deposit secures your place; the balance is paid on arrival in Cusco.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="tag">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14.1 5.6 9.9 3.4a2 2 0 0 0-1.8 0L3.6 5.7A1 1 0 0 0 3 6.6v13.8a1 1 0 0 0 1.4.9l3.7-1.9a2 2 0 0 1 1.8 0l4.2 2.2a2 2 0 0 0 1.8 0l4.5-2.3a1 1 0 0 0 .6-.9V4.6a1 1 0 0 0-1.4-.9l-3.7 1.9a2 2 0 0 1-1.8 0ZM15 5.8v15M9 3.2v15" />
                </svg>{" "}
                Explore Peru
              </span>
              <h2>More of Peru to discover</h2>
              <p className="lead">Combine Machu Picchu with Cusco’s classics, canyons, Lake Titicaca and the Amazon.</p>
            </div>
            <Link className="btn btn--soft" href="/c/tours">
              All destinations{" "}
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
          <div className="dgrid">
            <a className="d d--tall" href="https://www.greenperuadventures.com/types/classic-tours-cusco/">
              <img src="/img/2023/09/cusco-peru.jpg" alt="Cusco" loading="lazy" />
              <span>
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
                Cusco &amp; Sacred Valley
              </span>
            </a>{" "}
            <a className="d" href="https://www.greenperuadventures.com/types/tour-to-arequipa/">
              <img src="/img/2016/05/arequipa-colca-canyon-3-days.jpg" alt="Colca Canyon" loading="lazy" />
              <span>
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
                Arequipa &amp; Colca
              </span>
            </a>{" "}
            <a className="d" href="https://www.greenperuadventures.com/types/tour-puno/">
              <img src="/img/2016/05/titicaca-lake-3-days.jpg" alt="Lake Titicaca" loading="lazy" />
              <span>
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
                Lake Titicaca
              </span>
            </a>{" "}
            <a className="d" href="https://www.greenperuadventures.com/types/tour-to-nazca-and-lima/">
              <img src="/img/2016/05/nazca-peru.jpg" alt="Nazca Lines" loading="lazy" />
              <span>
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
                Nazca &amp; Lima
              </span>
            </a>{" "}
            <a className="d" href="https://www.greenperuadventures.com/types/jungle-expedition/">
              <img src="/img/2016/06/cocha_perdida_1.jpg" alt="Puerto Maldonado" loading="lazy" />
              <span>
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
                Puerto Maldonado
              </span>
            </a>{" "}
            <a className="d" href="https://www.greenperuadventures.com/types/manu-reserve/">
              <img src="/img/2016/05/manu-peru-3-days.jpg" alt="Manu" loading="lazy" />
              <span>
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
                Manu Reserve
              </span>
            </a>{" "}
            <a className="d" href="https://www.greenperuadventures.com/types/tour-packages/">
              <img src="/img/2016/05/lima-peru-16-days.jpg" alt="Lima" loading="lazy" />
              <span>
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
                Peru &amp; Bolivia
              </span>
            </a>
          </div>
          <div className="chips">
            <b>More tour types:</b>{" "}
            <a href="https://www.greenperuadventures.com/types/adventure-1-day-trek-in-cusco/">1 Day Treks</a>{" "}
            <a href="https://www.greenperuadventures.com/types/adventure-tours/">Adventure Tours</a>{" "}
            <a href="https://www.greenperuadventures.com/types/train-to-machu-picchu/">Machu Picchu by Train</a>{" "}
            <a href="https://www.greenperuadventures.com/types/combined-tours-to-machu-picchu/">Combined Tours</a>
          </div>
        </div>
      </section>

      <section className="sec" id="why" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="why">
            <div>
              <span className="tag">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z" />
                  <path d="M2 21c0-3 1.9-5.4 5.2-6.1 2.4-.5 4.8-2 5.8-3.9" />
                </svg>{" "}
                Why travel with us
              </span>
              <h2>Honest, local and green since 2011</h2>
              <p>
                Our founding idea was a new concept of tourism with social responsibility, integrity and cultural
                awareness at its core.
              </p>
              <div className="why__img">
                <img src="/img/2025/01/F-Lares-indig.jpg" alt="Andean family in the Lares Valley" loading="lazy" />
              </div>
            </div>
            <div className="wgrid">
              <div className="w">
                <div className="w__ico">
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
                    <path d="m16.2 7.8-2.1 6.4-6.4 2.1 2.1-6.4 6.4-2.1Z" />
                  </svg>
                </div>
                <h3>Local expertise in Cusco</h3>
                <p>Office, guides and operations based in Cusco and the Sacred Valley.</p>
              </div>
              <div className="w">
                <div className="w__ico">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m8 3 4 8 5-5 5 15H2L8 3Z" />
                  </svg>
                </div>
                <h3>Experienced guides</h3>
                <p>Like Alex: 18 years in adventure tourism and 500+ Inca Trails.</p>
              </div>
              <div className="w">
                <div className="w__ico">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z" />
                    <path d="M2 21c0-3 1.9-5.4 5.2-6.1 2.4-.5 4.8-2 5.8-3.9" />
                  </svg>
                </div>
                <h3>Responsible tourism</h3>
                <p>Biodegradable soaps, reusable snack bags and support for native reforestation.</p>
              </div>
              <div className="w">
                <div className="w__ico">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />
                  </svg>
                </div>
                <h3>Tailored to you</h3>
                <p>Private or group, half-day tours to multi-city journeys.</p>
              </div>
              <div className="w">
                <div className="w__ico">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                </div>
                <h3>Guaranteed departures</h3>
                <p>All departures guaranteed (except unforeseen circumstances).</p>
              </div>
              <div className="w">
                <div className="w__ico">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
                  </svg>
                </div>
                <h3>Fair to people</h3>
                <p>Fair prices for travellers and fair salaries for our staff.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec mint">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="tag">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9.6 6C6.1 7.3 4 10.2 4 13.9V18h6v-6H7c0-2.3 1.3-4 3.4-4.7L9.6 6Zm10 0C16.1 7.3 14 10.2 14 13.9V18h6v-6h-3c0-2.3 1.3-4 3.4-4.7L19.6 6Z" />
                </svg>{" "}
                Our testimonials
              </span>
              <h2>Happy travellers on Tripadvisor</h2>
            </div>
            <div className="ta-box">
              <b>Excellent</b>
              <span>
                Tripadvisor rating
                <br />
                based on 94 reviews
              </span>
            </div>
          </div>
          <div className="revs">
            <article className="rev">
              <h3>Great experience to see many sites in Peru!</h3>
              <p>
                “A big thanks to Leo for a wonderfully planned trip. There was always a driver waiting for us when we
                landed… Alex proved to be an outstanding guide in Sacred Valley.”
              </p>
              <footer>
                <span className="av">RB</span>
                <div>
                  <b>Roxane B</b>
                  <small>Tripadvisor review</small>
                </div>
              </footer>
            </article>
            <article className="rev">
              <h3>Personalized adventure of a lifetime</h3>
              <p>
                “Leo, the owner of Green Peru Adventures, listened to all my ideas and planned an excellent trip for us!
                … Our tour guide, Freddie, was knowledgeable, entertaining, patient.”
              </p>
              <footer>
                <span className="av">KW</span>
                <div>
                  <b>krwalker77</b>
                  <small>Tripadvisor review</small>
                </div>
              </footer>
            </article>
            <article className="rev">
              <h3>Great experience!</h3>
              <p>
                “They were well organized, always punctual, helpful, and friendly. They created a customized package for
                us… The staff answered all our questions in a timely manner through WhatsApp.”
              </p>
              <footer>
                <span className="av">XB</span>
                <div>
                  <b>Xochitl B</b>
                  <small>Tripadvisor review</small>
                </div>
              </footer>
            </article>
          </div>
          <p className="center" style={{ margin: "36px 0 0" }}>
            <a
              className="btn btn--soft"
              href="https://www.tripadvisor.com/Attraction_Review-g294314-d4809804-Reviews-Green_Peru_Adventures-Cusco_Cusco_Region.html"
            >
              Read all reviews{" "}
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

      <section className="sec" id="about">
        <div className="wrap about">
          <div className="about__pics">
            <figure>
              <img src="/img/2026/07/Alex-herway.jpeg" alt="Guide Alex at Machu Picchu" loading="lazy" />
            </figure>
            <figure>
              <img src="/img/2025/01/lares.jpg" alt="Trekkers in the Lares Valley" loading="lazy" />
            </figure>
          </div>
          <div>
            <span className="tag">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
              </svg>{" "}
              Who we are
            </span>
            <h2>A Cusco agency born from a love of adventure</h2>
            <p className="lead">
              Founder Roland Leonardo travelled the world and worked across South America as a tour leader before
              founding Green Peru Adventures in Cusco in 2011.
            </p>
            <p>
              Our English-speaking team offers tours and all-inclusive packages in Peru and Bolivia, and books airline,
              train and bus tickets too.
            </p>
            <div className="facts">
              <div>
                <b>2011</b>
                <span>Founded in Cusco</span>
              </div>
              <div>
                <b>4</b>
                <span>Languages spoken by our founder</span>
              </div>
              <div>
                <b>RUC</b>
                <span>Official Peruvian company</span>
              </div>
            </div>
            <Link className="btn" href="/c/who-we-are">
              Meet our team{" "}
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
      </section>

      <section id="contact">
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Ready to plan your Peru adventure?</h2>
              <p>Tell us your dates and how you like to travel — our team in Cusco will shape the trip around you.</p>
            </div>
            <div className="cta__btns">
              <a className="btn btn--white" href="mailto:info@greenperuadventures.com">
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
              <a className="btn btn--wa" href="https://wa.me/51993365936">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.4-8.4Z" />
                </svg>{" "}
                WhatsApp +51 993 365 936
              </a>{" "}
              <small>Office: APV Villa Paccarectambo D-24, Huancaro, Santiago, Cusco</small>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
