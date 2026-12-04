import Link from "next/link";
import type { Metadata } from "next";
import Cta from "@/designs/a/Cta";

export const metadata: Metadata = {
  description:
    "Adventure treks to Machu Picchu and holiday tours all over Peru, planned and guided by a local team in Cusco since 2011.",
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__media">
          <img
            src="/img/2025/01/machu-picchu-b1.webp"
            alt="Machu Picchu citadel with Huayna Picchu under dramatic clouds"
            width="1920"
            height="1000"
            fetchPriority="high"
          />
        </div>
        <div className="container">
          <div className="hero__content">
            <span className="eyebrow">Cusco-based tour operator · since 2011</span>
            <h1>
              Let your Peru adventure <em>begin</em>
            </h1>
            <p>
              Adventure treks to Machu Picchu and holiday tours all over Peru — planned and guided by our local team in
              Cusco, and tailored to the way you want to travel.
            </p>
            <div className="hero__ctas">
              <Link className="btn" href="/a/tours">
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
              </Link>{" "}
              <Link className="btn btn--ghost" href="/a/contact">
                Plan Your Trip
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="trust">
        <div className="container">
          <div className="trust__bar">
            <div className="trust__item">
              <span className="trust__ico">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1" />
                </svg>
              </span>
              <div>
                <strong>Rated “Excellent”</strong>
                <span>on Tripadvisor · 94 reviews</span>
              </div>
            </div>
            <div className="trust__item">
              <span className="trust__ico">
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
                </svg>
              </span>
              <div>
                <strong>Local team in Cusco</strong>
                <span>Founded in 2011 by Roland Leonardo</span>
              </div>
            </div>
            <div className="trust__item">
              <span className="trust__ico">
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
              </span>
              <div>
                <strong>Official Peruvian company</strong>
                <span>Licensed · RUC 20564395529</span>
              </div>
            </div>
            <div className="trust__item">
              <span className="trust__ico">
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
                </svg>
              </span>
              <div>
                <strong>24-hour emergency support</strong>
                <span>Local phone provided on tour</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="section" id="featured">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">Featured treks</span>
              <h2>Best alternative Inca trails to Machu Picchu</h2>
              <p className="lead">
                Quieter paths, snow-capped passes, Andean villages and hot springs — each one ends at the gates of Machu
                Picchu.
              </p>
            </div>
            <Link className="btn btn--outline" href="/a/tours">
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
          <div className="grid grid--4">
            <article className="tour-card reveal">
              <div className="tour-card__media">
                <img
                  src="/img/2025/05/Salkantay-Trek.jpg"
                  alt="Hikers on the Salkantay trail below glaciated peaks"
                  loading="lazy"
                  width="600"
                  height="450"
                />{" "}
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
                <p>
                  Named one of the world’s best treks by National Geographic Adventure — snowy passes, cloud forest and
                  jungle.
                </p>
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
                  alt="Inca Jungle Trail through green mountains"
                  loading="lazy"
                  width="600"
                  height="450"
                />{" "}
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
                <p>
                  Downhill mountain biking and jungle trails to Machu Picchu. We operate it ourselves, with year-round
                  departures.
                </p>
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
                  alt="Carrier llamas on the Llama Lares trek"
                  loading="lazy"
                  width="600"
                  height="450"
                />{" "}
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
                <p>
                  Travel the Andes as the Incas did — with carrier llamas and llama breeders, lagoons and natural hot
                  springs.
                </p>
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
                  alt="Trail through the Lares Valley"
                  loading="lazy"
                  width="600"
                  height="450"
                />{" "}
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
                <p>
                  Meet alpaca and llama shepherds, bathe in the hot springs of Lares and discover glacial lagoons of the
                  Andes.
                </p>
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
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className="mp">
            <div className="mp__visual reveal">
              <div className="mp__img-main">
                <img
                  src="/img/2025/01/Machu-Picchu-.jpg"
                  alt="Machu Picchu terraces and Huayna Picchu"
                  loading="lazy"
                  width="1600"
                  height="1200"
                />
              </div>
              <div className="mp__img-small">
                <img
                  src="/img/2023/09/inti-punku-1.jpg"
                  alt="View from Inti Punku, the Sun Gate"
                  loading="lazy"
                  width="550"
                  height="413"
                />
              </div>
              <div className="mp__chip">
                <strong>Machu Picchu</strong>New Seven Wonder of the World
              </div>
            </div>
            <div className="reveal">
              <span className="eyebrow">Machu Picchu experiences</span>
              <h2>Every way to reach the lost city of the Incas</h2>
              <p className="lead">
                Built around the mid-15th century under Inca Pachacuteq, Machu Picchu is the best-known Inca site in the
                world. Walk in on a historic trail, take a quieter alternative trek, or arrive comfortably by train.
              </p>
              <ul className="routes">
                <li>
                  <Link className="route" href="/a/tours#inca-trail">
                    <img src="/img/2016/05/classic-inca-trail-4-days.jpg" alt="" loading="lazy" />
                    <div>
                      <strong>Inca Trails to Machu Picchu</strong>
                      <span>The Classic 4-day trail, the Short 2-day trail and the Original Inca Amazon Trail</span>
                    </div>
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
                  </Link>
                </li>
                <li>
                  <Link className="route" href="/a/tours#machu-picchu-treks">
                    <img src="/img/2025/05/salkantay-mountain.jpg" alt="" loading="lazy" />
                    <div>
                      <strong>Alternative treks</strong>
                      <span>Salkantay, Lares, Llama Lares and the Inca Jungle Trail</span>
                    </div>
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
                  </Link>
                </li>
                <li>
                  <Link className="route" href="/a/tours#machu-picchu-treks">
                    <img src="/img/2017/06/tour-to-machu-picchu-2-days-01.jpg" alt="" loading="lazy" />
                    <div>
                      <strong>Tours by train</strong>
                      <span>Visit Machu Picchu without the trek</span>
                    </div>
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
                  </Link>
                </li>
                <li>
                  <Link className="route" href="/a/tours#machu-picchu-treks">
                    <img src="/img/2016/05/paragliding-sacred-valley.jpg" alt="" loading="lazy" />
                    <div>
                      <strong>Combined tours</strong>
                      <span>Machu Picchu together with more of Cusco and the Sacred Valley</span>
                    </div>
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
                  </Link>
                </li>
              </ul>
              <Link className="btn" href="/a/tours#inca-trail">
                Explore Machu Picchu tours{" "}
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
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">Explore Peru</span>
              <h2>From the Andes to the Amazon</h2>
              <p className="lead">
                Extend your journey beyond Cusco — canyons, the highest navigable lake, desert lines and rainforest
                reserves.
              </p>
            </div>
            <Link className="btn btn--outline" href="/a/tours#beyond-cusco">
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
          <div className="bento">
            <Link className="dest dest--xl reveal" href="/a/tours#cusco">
              <img src="/img/2023/09/cusco-peru.jpg" alt="Cusco rooftops and Plaza de Armas" loading="lazy" />{" "}
              <span className="dest__go">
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
              <div>
                <span className="dest__label">Our home base</span>
                <h3>Cusco &amp; the Sacred Valley</h3>
                <p>Classic tours, one-day treks and adventures — paragliding, mountain biking and horseback riding.</p>
              </div>
            </Link>{" "}
            <Link className="dest reveal" href="/a/tours#beyond-cusco">
              <img src="/img/2016/05/arequipa-colca-canyon-3-days.jpg" alt="Colca Canyon" loading="lazy" />{" "}
              <span className="dest__go">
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
              <div>
                <span className="dest__label">Extension</span>
                <h3>Arequipa &amp; Colca Canyon</h3>
              </div>
            </Link>{" "}
            <Link className="dest reveal" href="/a/tours#beyond-cusco">
              <img src="/img/2016/05/titicaca-lake-3-days.jpg" alt="Lake Titicaca" loading="lazy" />{" "}
              <span className="dest__go">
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
              <div>
                <span className="dest__label">Extension</span>
                <h3>Puno &amp; Lake Titicaca</h3>
              </div>
            </Link>{" "}
            <Link className="dest reveal" href="/a/tours#beyond-cusco">
              <img src="/img/2016/05/nazca-peru.jpg" alt="Nazca Lines" loading="lazy" />{" "}
              <span className="dest__go">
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
              <div>
                <span className="dest__label">Extension</span>
                <h3>Nazca &amp; Lima</h3>
              </div>
            </Link>{" "}
            <Link className="dest reveal" href="/a/tours#beyond-cusco">
              <img src="/img/2016/06/cocha_perdida_1.jpg" alt="Amazon lake near Puerto Maldonado" loading="lazy" />{" "}
              <span className="dest__go">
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
              <div>
                <span className="dest__label">Jungle expedition</span>
                <h3>Puerto Maldonado</h3>
              </div>
            </Link>{" "}
            <Link className="dest dest--wide reveal" href="/a/tours#beyond-cusco">
              <img src="/img/2016/05/manu-peru-3-days.jpg" alt="Manu rainforest" loading="lazy" />{" "}
              <span className="dest__go">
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
              <div>
                <span className="dest__label">Amazon</span>
                <h3>Manu Biosphere Reserve</h3>
                <p>Expeditions into one of Peru’s great rainforest reserves.</p>
              </div>
            </Link>{" "}
            <Link className="dest dest--wide reveal" href="/a/tours#beyond-cusco">
              <img src="/img/2016/05/lima-peru-16-days.jpg" alt="Peru landscape" loading="lazy" />{" "}
              <span className="dest__go">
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
              <div>
                <span className="dest__label">Tour packages</span>
                <h3>Peru &amp; Bolivia</h3>
                <p>All-inclusive multi-day journeys, planned end to end.</p>
              </div>
            </Link>
          </div>
          <div className="subcats reveal">
            <span>Around Cusco:</span>{" "}
            <Link className="pill" href="/a/tours#cusco">
              Classic Tours
            </Link>{" "}
            <Link className="pill" href="/a/tours#cusco">
              Adventure Tours
            </Link>{" "}
            <Link className="pill" href="/a/tours#cusco">
              1 Day Treks
            </Link>{" "}
            <Link className="pill" href="/a/tours#cusco">
              Treks in Cusco
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="why">
            <div className="why__intro reveal">
              <span className="eyebrow">Why choose us</span>
              <h2>Honest, local and green — since 2011</h2>
              <p className="lead">
                We started Green Peru Adventures to create a new kind of tourism, with social responsibility, integrity
                and cultural awareness at its core.
              </p>
              <p>
                With any tour you book, we can include a free walking tour of historic Cusco with one of our
                multilingual guides — just ask.
              </p>
              <Link className="btn btn--white" href="/a/why-with-us" style={{ marginTop: "8px" }}>
                Why travel with us{" "}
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
            <div className="why__grid reveal">
              <div className="feature">
                <div className="feature__ico">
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
                <p>Our office, guides and operations team are based in Cusco and the Sacred Valley — this is home.</p>
              </div>
              <div className="feature">
                <div className="feature__ico">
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
                <h3>Adventure trekking experience</h3>
                <p>
                  Guides like Alex have 18 years in adventure tourism and have walked the Inca Trail more than 500
                  times.
                </p>
              </div>
              <div className="feature">
                <div className="feature__ico">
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
                <p>
                  Biodegradable soaps, reusable snack bags instead of plastic, and a share of profits for native
                  reforestation.
                </p>
              </div>
              <div className="feature">
                <div className="feature__ico">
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
                <h3>Personalised travel</h3>
                <p>
                  Every service can be tailored to you — private or group, from half-day tours to multi-city journeys.
                </p>
              </div>
              <div className="feature">
                <div className="feature__ico">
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
                <p>
                  We guarantee all tour departures (except unforeseen circumstances) and we’re punctual with our
                  schedules.
                </p>
              </div>
              <div className="feature">
                <div className="feature__ico">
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
                <p>
                  Fair prices for travellers, fair salaries for our staff and paid opportunities for young local talent.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about">
            <div className="about__media reveal">
              <figure className="tall">
                <img src="/img/2025/01/F-Lares-indig.jpg" alt="Andean community in the Lares Valley" loading="lazy" />
              </figure>
              <figure className="sq">
                <img src="/img/2025/01/abra-malaga.jpg" alt="Abra Malaga mountain pass" loading="lazy" />
              </figure>
              <div className="about__stamp">
                <strong>2011</strong>
                <span>Founded in Cusco by Roland Leonardo</span>
              </div>
            </div>
            <div className="reveal">
              <span className="eyebrow">About Green Peru Adventures</span>
              <h2>A Cusco travel agency built on a love of adventure</h2>
              <p className="lead">
                Our founder Roland Leonardo travelled the world and worked across South America as a tour leader before
                bringing that spirit home to Peru.
              </p>
              <p>
                Today our English-speaking team shares Peru with travellers from all corners of the globe — with a
                philosophy of honesty and transparency in everything we do.
              </p>
              <ul className="checks">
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
                  </svg>
                  <span>Tours and all-inclusive packages across Peru and Bolivia</span>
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
                  </svg>
                  <span>We also book airline, train and bus tickets for you</span>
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
                  </svg>
                  <span>Roland speaks Spanish, Dutch, English and Portuguese</span>
                </li>
              </ul>
              <Link className="btn" href="/a/who-we-are">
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
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">Our testimonials</span>
              <h2>What our clients say on Tripadvisor</h2>
              <p className="lead">Real experiences from travellers who explored Peru with us.</p>
            </div>
            <div className="ta-summary">
              <span className="ta-summary__score">Excellent</span>
              <div>
                <small>Tripadvisor rating</small>
                <strong>Based on 94 reviews</strong>
              </div>
            </div>
          </div>
          <div className="reviews">
            <article className="review reveal">
              <span className="review__q">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9.6 6C6.1 7.3 4 10.2 4 13.9V18h6v-6H7c0-2.3 1.3-4 3.4-4.7L9.6 6Zm10 0C16.1 7.3 14 10.2 14 13.9V18h6v-6h-3c0-2.3 1.3-4 3.4-4.7L19.6 6Z" />
                </svg>
              </span>
              <h3>Great experience to see many sites in Peru!</h3>
              <p>
                “A big thanks to Leo for a wonderfully planned trip. There was always a driver waiting for us when we
                landed… Alex proved to be an outstanding guide in Sacred Valley. Alex’s English was perfect, he knew his
                history and sites extremely well.”
              </p>
              <footer>
                <span className="avatar">RB</span>
                <div>
                  <strong>Roxane B</strong>
                  <span>Tripadvisor review</span>
                </div>
                <span className="verified">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2 9.5 4.5H6a1.5 1.5 0 0 0-1.5 1.5v3.5L2 12l2.5 2.5V18A1.5 1.5 0 0 0 6 19.5h3.5L12 22l2.5-2.5H18a1.5 1.5 0 0 0 1.5-1.5v-3.5L22 12l-2.5-2.5V6A1.5 1.5 0 0 0 18 4.5h-3.5Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>{" "}
                  Verified
                </span>
              </footer>
            </article>
            <article className="review reveal">
              <span className="review__q">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9.6 6C6.1 7.3 4 10.2 4 13.9V18h6v-6H7c0-2.3 1.3-4 3.4-4.7L9.6 6Zm10 0C16.1 7.3 14 10.2 14 13.9V18h6v-6h-3c0-2.3 1.3-4 3.4-4.7L19.6 6Z" />
                </svg>
              </span>
              <h3>Personalized adventure of a lifetime</h3>
              <p>
                “Leo, the owner of Green Peru Adventures, listened to all my ideas and planned an excellent trip for us!
                … Our tour guide, Freddie, was knowledgeable, entertaining, patient, and just great to hang around
                with!”
              </p>
              <footer>
                <span className="avatar">KW</span>
                <div>
                  <strong>krwalker77</strong>
                  <span>Tripadvisor review</span>
                </div>
                <span className="verified">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2 9.5 4.5H6a1.5 1.5 0 0 0-1.5 1.5v3.5L2 12l2.5 2.5V18A1.5 1.5 0 0 0 6 19.5h3.5L12 22l2.5-2.5H18a1.5 1.5 0 0 0 1.5-1.5v-3.5L22 12l-2.5-2.5V6A1.5 1.5 0 0 0 18 4.5h-3.5Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>{" "}
                  Verified
                </span>
              </footer>
            </article>
            <article className="review reveal">
              <span className="review__q">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9.6 6C6.1 7.3 4 10.2 4 13.9V18h6v-6H7c0-2.3 1.3-4 3.4-4.7L9.6 6Zm10 0C16.1 7.3 14 10.2 14 13.9V18h6v-6h-3c0-2.3 1.3-4 3.4-4.7L19.6 6Z" />
                </svg>
              </span>
              <h3>Great experience!</h3>
              <p>
                “They were well organized, always punctual, helpful, and friendly. They created a customized package for
                us… The staff answered all our questions in a timely manner through WhatsApp, and was very accommodating
                to our requests.”
              </p>
              <footer>
                <span className="avatar">XB</span>
                <div>
                  <strong>Xochitl B</strong>
                  <span>Tripadvisor review</span>
                </div>
                <span className="verified">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2 9.5 4.5H6a1.5 1.5 0 0 0-1.5 1.5v3.5L2 12l2.5 2.5V18A1.5 1.5 0 0 0 6 19.5h3.5L12 22l2.5-2.5H18a1.5 1.5 0 0 0 1.5-1.5v-3.5L22 12l-2.5-2.5V6A1.5 1.5 0 0 0 18 4.5h-3.5Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>{" "}
                  Verified
                </span>
              </footer>
            </article>
          </div>
          <div style={{ textAlign: "center", marginTop: "40px" }} className="reveal">
            <a
              className="btn btn--outline"
              href="https://www.tripadvisor.com/Attraction_Review-g294314-d4809804-Reviews-Green_Peru_Adventures-Cusco_Cusco_Region.html"
              target="_blank"
              rel="noopener"
            >
              Read all reviews on Tripadvisor{" "}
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
          </div>
        </div>
      </section>

      <div style={{ height: "var(--section)" }}></div>
      <Cta />
    </>
  );
}
