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
        <img
          src="/img/2025/01/machu-picchu-b1.webp"
          alt="Machu Picchu and Huayna Picchu under dramatic clouds"
          width="1920"
          height="1000"
          fetchPriority="high"
        />
        <div className="wrap hero__c">
          <span className="kicker">Cusco, Peru · local tour operator since 2011</span>
          <h1>Walk the Andes to Machu Picchu</h1>
          <p>
            Adventure treks and holiday tours all over Peru — planned and guided by our own team in Cusco, and tailored
            to you.
          </p>
          <div className="hero__cta">
            <a className="btn" href="#treks">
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
            <a className="btn btn--line" href="#contact">
              Plan Your Trip
            </a>
          </div>
          <nav className="hero__tours" aria-label="Featured treks">
            <Link href="/b/tours/salkantay-trek">
              <small>5 days · from US$780</small>
              <b>Salkantay Trek</b>
              <span>Snow passes &amp; cloud forest</span>
            </Link>{" "}
            <a href="https://www.greenperuadventures.com/tour/inca-jungle-trail-to-machu-picchu-in-4-days-and-3-nights/">
              <small>4 days · from US$560</small>
              <b>Inca Jungle Trail</b>
              <span>Bike, hike &amp; hot springs</span>
            </a>{" "}
            <a href="https://www.greenperuadventures.com/tour/llama-lares-trek-to-machu-picchu-4-days-3-nights/">
              <small>4 days · from US$760</small>
              <b>Llama Lares Trek</b>
              <span>With carrier llamas</span>
            </a>{" "}
            <a href="https://www.greenperuadventures.com/tour/classic-inca-trail-to-machu-picchu-4-days-3-nights/">
              <small>4 days · from US$890</small>
              <b>Classic Inca Trail</b>
              <span>The original route</span>
            </a>
          </nav>
        </div>
      </section>
      <div className="textile" aria-hidden="true"></div>

      <section className="sec sandbg" id="about">
        <div className="wrap intro">
          <div>
            <span className="kicker">Who we are</span>
            <h2>
              A Cusco-born agency built on adventure, <em>honesty and respect</em> for Peru.
            </h2>
            <p className="lead" style={{ marginTop: "24px" }}>
              Founder Roland Leonardo worked across South America as a tour leader before bringing that spirit home in
              2011. Today our English-speaking team shares Peru with travellers from all corners of the globe.
            </p>
            <Link className="more" href="/b/who-we-are">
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
          <div className="stats">
            <div className="stat">
              <b>2011</b>
              <span>Founded in Cusco by Roland Leonardo</span>
            </div>
            <div className="stat">
              <b>94</b>
              <span>Tripadvisor reviews, rated “Excellent”</span>
            </div>
            <div className="stat">
              <b>500+</b>
              <span>Inca Trail treks completed by our guide Alex</span>
            </div>
            <div className="stat">
              <b>4</b>
              <span>Languages spoken by our founder: ES · NL · EN · PT</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec dark" id="treks">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="kicker">Best alternative Inca trails</span>
              <h2>Treks to Machu Picchu</h2>
              <p className="lead">
                Quieter paths through Andean villages, high passes and cloud forest — each one ending at the gates of
                the lost city.
              </p>
            </div>
            <Link className="more" href="/b/tours">
              All tours{" "}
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
          <div className="treks">
            <Link className="trek" href="/b/tours/salkantay-trek">
              <img src="/img/2025/05/Salkantay-Trek.jpg" alt="Humantay Lagoon on the Salkantay Trek" loading="lazy" />
              <span className="trek__d">5 Days / 4 Nights</span>
              <h3>Salkantay Trek</h3>
              <p>Named one of the world’s best treks by National Geographic Adventure.</p>
              <div className="trek__f">
                <div>
                  <small>From</small>
                  <b>US$780</b>
                </div>
                <span className="trek__go">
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
            </Link>{" "}
            <a
              className="trek"
              href="https://www.greenperuadventures.com/tour/inca-jungle-trail-to-machu-picchu-in-4-days-and-3-nights/"
            >
              <img src="/img/2025/01/Inca-junge-trail-abi.jpg" alt="Group on the Inca Jungle Trail" loading="lazy" />
              <span className="trek__d">4 Days / 3 Nights</span>
              <h3>Inca Jungle Trail</h3>
              <p>Downhill biking and jungle trails — operated by us, year-round departures.</p>
              <div className="trek__f">
                <div>
                  <small>From</small>
                  <b>US$560</b>
                </div>
                <span className="trek__go">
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
            </a>{" "}
            <a
              className="trek"
              href="https://www.greenperuadventures.com/tour/llama-lares-trek-to-machu-picchu-4-days-3-nights/"
            >
              <img src="/img/2018/10/facebook.2.jpg" alt="Carrier llamas on the Llama Lares trek" loading="lazy" />
              <span className="trek__d">4 Days / 3 Nights</span>
              <h3>Llama Lares Trek</h3>
              <p>Travel the Andes as the Incas did, with carrier llamas and llama breeders.</p>
              <div className="trek__f">
                <div>
                  <small>From</small>
                  <b>US$760</b>
                </div>
                <span className="trek__go">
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
            </a>{" "}
            <a
              className="trek"
              href="https://www.greenperuadventures.com/tour/lares-valley-trek-to-machu-picchu-4-days-3-nights/"
            >
              <img src="/img/2025/01/lares-valley-trail.jpg" alt="Pack horses in the Lares Valley" loading="lazy" />
              <span className="trek__d">4 Days / 3 Nights</span>
              <h3>Lares Valley Trek</h3>
              <p>Shepherd communities, Lares hot springs and glacial lagoons.</p>
              <div className="trek__f">
                <div>
                  <small>From</small>
                  <b>US$740</b>
                </div>
                <span className="trek__go">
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
          </div>
        </div>
      </section>

      <section className="mp">
        <img src="/img/2025/01/Machu-Picchu-.jpg" alt="Machu Picchu terraces" loading="lazy" />
        <div className="wrap">
          <div className="mp__c">
            <span className="kicker" style={{ color: "var(--green-hi)" }}>
              New Seven Wonder of the World
            </span>
            <h2>Every way into Machu Picchu</h2>
            <p className="lead">
              Built around the mid-15th century under Inca Pachacuteq, the lost city of the Incas can be reached on
              foot, by train — or both.
            </p>
            <nav className="routes" aria-label="Machu Picchu tours">
              <a href="https://www.greenperuadventures.com/types/inca-trail-to-machu-picchu/">
                <div>
                  <b>Inca Trails</b>
                  <span>Classic 4 days · Short 2 days · Original Inca Amazon Trail</span>
                </div>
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
              <a href="#treks">
                <div>
                  <b>Alternative treks</b>
                  <span>Salkantay, Lares, Llama Lares, Inca Jungle</span>
                </div>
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
              <a href="https://www.greenperuadventures.com/types/train-to-machu-picchu/">
                <div>
                  <b>Tours by train</b>
                  <span>Visit Machu Picchu without the trek</span>
                </div>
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
              <a href="https://www.greenperuadventures.com/types/combined-tours-to-machu-picchu/">
                <div>
                  <b>Combined tours</b>
                  <span>Machu Picchu plus more of Cusco</span>
                </div>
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
            </nav>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="kicker">Explore Peru</span>
              <h2>From Cusco to the Amazon</h2>
              <p className="lead">
                Extend your journey with canyons, the highest navigable lake, the desert coast and the rainforest.
              </p>
            </div>
            <Link className="more" href="/b/tours">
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
          <div className="dests">
            <a className="dest dest--big" href="https://www.greenperuadventures.com/types/classic-tours-cusco/">
              <div className="dest__img">
                <img src="/img/2023/09/cusco-peru.jpg" alt="Cusco cathedral" loading="lazy" />
              </div>
              <small>Our home base</small>
              <h3>Cusco &amp; the Sacred Valley</h3>
              <p>Classic tours, day treks, paragliding, mountain biking and horseback riding.</p>
            </a>{" "}
            <a className="dest" href="https://www.greenperuadventures.com/types/tour-to-arequipa/">
              <div className="dest__img">
                <img
                  src="/img/2016/05/arequipa-colca-canyon-3-days.jpg"
                  alt="Condor over Colca Canyon"
                  loading="lazy"
                />
              </div>
              <small>Extension</small>
              <h3>Arequipa &amp; Colca Canyon</h3>
            </a>{" "}
            <a className="dest" href="https://www.greenperuadventures.com/types/tour-puno/">
              <div className="dest__img">
                <img src="/img/2016/05/titicaca-lake-3-days.jpg" alt="Lake Titicaca" loading="lazy" />
              </div>
              <small>Extension</small>
              <h3>Puno &amp; Lake Titicaca</h3>
            </a>{" "}
            <a className="dest" href="https://www.greenperuadventures.com/types/tour-to-nazca-and-lima/">
              <div className="dest__img">
                <img src="/img/2016/05/nazca-peru.jpg" alt="Nazca Lines" loading="lazy" />
              </div>
              <small>Extension</small>
              <h3>Nazca &amp; Lima</h3>
            </a>{" "}
            <a className="dest" href="https://www.greenperuadventures.com/types/manu-reserve/">
              <div className="dest__img">
                <img src="/img/2016/05/manu-peru-3-days.jpg" alt="Monkey in Manu" loading="lazy" />
              </div>
              <small>Amazon</small>
              <h3>Manu &amp; Puerto Maldonado</h3>
            </a>
          </div>
        </div>
      </section>

      <section className="sec sandbg" id="why">
        <div className="wrap why">
          <div className="why__img">
            <figure>
              <img src="/img/2025/01/F-Lares-indig.jpg" alt="Andean family in the Lares Valley" loading="lazy" />
            </figure>
            <div className="why__tag">“Green” means making a difference while travelling around Peru.</div>
          </div>
          <div>
            <span className="kicker">Why travel with us</span>
            <h2>Honest, local and green</h2>
            <p className="lead">
              A new concept of tourism with social responsibility, integrity and cultural awareness at its core.
            </p>
            <div className="feats">
              <div className="feat">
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
                <h3>Local expertise</h3>
                <p>Our office, guides and operations team are based in Cusco and the Sacred Valley.</p>
              </div>
              <div className="feat">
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
                <h3>Responsible tourism</h3>
                <p>Biodegradable soaps, reusable snack bags and a share of profits for native reforestation.</p>
              </div>
              <div className="feat">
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
                <h3>Tailored to you</h3>
                <p>Every service can be personalised — private or group, half-day to multi-city.</p>
              </div>
              <div className="feat">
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
                <h3>Guaranteed departures</h3>
                <p>All departures guaranteed (except unforeseen circumstances), always punctual.</p>
              </div>
              <div className="feat">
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
                <h3>24-hour support</h3>
                <p>A local phone for 24-hour emergency support during your trip.</p>
              </div>
              <div className="feat">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="13" cy="4" r="2" />
                  <path d="m7 21 3-6 3 2v4M10 15l1-6 4 3 3 1M11 9 8 10l-2 3" />
                </svg>
                <h3>Free walking tour</h3>
                <p>On request with any tour — historic Cusco with a multilingual guide.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="kicker">Our team</span>
              <h2>The people behind your trip</h2>
            </div>
            <Link className="more" href="/b/who-we-are">
              About us{" "}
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
          <div className="team">
            <div className="mem">
              <div className="mem__p">
                <img src="/img/2016/05/roland-leonardo.jpg" alt="Roland Leonardo" loading="lazy" />
              </div>
              <h3>Roland Leonardo Gamboa</h3>
              <small>Founder &amp; General Manager</small>
              <p>Former tour leader across South America; speaks Spanish, Dutch, English and Portuguese.</p>
            </div>
            <div className="mem">
              <div className="mem__p">MS</div>
              <h3>Milagros Sumalave Gonzales</h3>
              <small>Operations Director</small>
              <p>Tourism graduate from Cusco, with us since 2015 — she handles every tour’s logistics.</p>
            </div>
            <div className="mem">
              <div className="mem__p">
                <img src="/img/2026/07/Maribel-650x1024.jpeg" alt="Maribel Ramos Soto" loading="lazy" />
              </div>
              <h3>Maribel Ramos Soto</h3>
              <small>Administration &amp; Accounting</small>
              <p>Professional accountant leading our administrative office since 2014.</p>
            </div>
            <div className="mem">
              <div className="mem__p">
                <img src="/img/2026/07/Alex-herway.jpeg" alt="Alex Herhuay Porcel" loading="lazy" />
              </div>
              <h3>Alex Herhuay Porcel</h3>
              <small>Professional Tour Guide</small>
              <p>Born in the Sacred Valley; 18 years’ experience and 500+ Inca Trails.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="kicker">Our testimonials</span>
              <h2>What travellers say</h2>
            </div>
            <div className="ta">
              <b>Excellent</b>
              <span>
                Tripadvisor rating
                <br />
                based on 94 reviews
              </span>
            </div>
          </div>
          <div className="revs">
            <article className="rev rev--big">
              <h3>Personalized adventure of a lifetime</h3>
              <blockquote>
                “Leo, the owner of Green Peru Adventures, listened to all my ideas and planned an excellent trip for us!
                … Our tour guide, Freddie, was knowledgeable, entertaining, patient, and just great to hang around
                with!”
              </blockquote>
              <cite>
                krwalker77<span>Tripadvisor review</span>
              </cite>
            </article>
            <article className="rev">
              <h3>Great experience to see many sites in Peru!</h3>
              <blockquote>
                “There was always a driver waiting for us when we landed… Alex proved to be an outstanding guide in
                Sacred Valley.”
              </blockquote>
              <cite>
                Roxane B<span>Tripadvisor review</span>
              </cite>
            </article>
            <article className="rev">
              <h3>A flawlessly organized Peru adventure</h3>
              <blockquote>
                “He dotted all the i’s and crossed all the t’s, making the whole experience seamless.”
              </blockquote>
              <cite>
                Renee B<span>Tripadvisor review</span>
              </cite>
            </article>
          </div>
          <p style={{ marginTop: "36px" }}>
            <a
              className="more"
              href="https://www.tripadvisor.com/Attraction_Review-g294314-d4809804-Reviews-Green_Peru_Adventures-Cusco_Cusco_Region.html"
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
          </p>
        </div>
      </section>

      <section className="sec sandbg" id="contact">
        <div className="wrap cta">
          <div>
            <span className="kicker">Plan your trip</span>
            <h2>Let your adventure begin</h2>
            <p className="lead">
              Tell us your dates and how you like to travel. Our team in Cusco will help you shape the trip.
            </p>
            <div className="cta__list">
              <a href="https://wa.me/51993365936">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.4-8.4Z" />
                </svg>
                <span>
                  <small>WhatsApp &amp; phone</small>+51 993 365 936
                </span>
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
                </svg>
                <span>
                  <small>Email</small>info@greenperuadventures.com
                </span>
              </a>
              <div>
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
                <span>
                  <small>Office</small>APV Villa Paccarectambo D-24, Huancaro, Santiago, Cusco – Peru
                </span>
              </div>
            </div>
          </div>
          <form className="form" data-demo="">
            <h3>Send an enquiry</h3>
            <div className="fld">
              <label htmlFor="n">Name</label>
              <input id="n" required />
            </div>
            <div className="fld">
              <label htmlFor="e">Email</label>
              <input id="e" type="email" required />
            </div>
            <div className="fld fld--w">
              <label htmlFor="t">Tour of interest</label>
              <select id="t">
                <option>Not sure yet — help me choose</option>
                <option>Salkantay Trek 5D/4N</option>
                <option>Inca Jungle Trail 4D/3N</option>
                <option>Llama Lares Trek 4D/3N</option>
                <option>Lares Valley Trek 4D/3N</option>
                <option>Classic Inca Trail 4D/3N</option>
                <option>Tours around Cusco</option>
                <option>Extension tours in Peru</option>
              </select>
            </div>
            <div className="fld">
              <label htmlFor="d">Start date</label>
              <input id="d" type="date" />
            </div>
            <div className="fld">
              <label htmlFor="p">Travellers</label>
              <input id="p" type="number" min="1" defaultValue="2" />
            </div>
            <div className="fld fld--w">
              <label htmlFor="m">Message</label>
              <textarea id="m"></textarea>
            </div>
            <button className="btn" type="submit">
              Send enquiry{" "}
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
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
