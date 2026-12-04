import Link from "next/link";
import type { Metadata } from "next";
import Cta from "@/designs/a/Cta";

export const metadata: Metadata = {
  title: "Why with Us",
  description:
    "Responsible tourism from Cusco: eco-friendly tours with experienced local guides, fair prices and salaries, guaranteed departures and 24-hour support.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <img src="/img/2025/01/abra-malaga.jpg" alt="" fetchPriority="high" />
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
            <span>Why with Us</span>
          </nav>
          <span className="eyebrow">Why with us</span>
          <h1>Responsible tourism — caring for our planet and our culture</h1>
          <p>
            A tour operator in Cusco guided by its belief in preserving the planet and honouring Peru’s indigenous
            culture.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <span className="eyebrow">Our approach</span>
              <h2>Tours tailored to you, with a lighter footprint</h2>
              <p>
                We provide paid opportunities to young adults who share our passion for sustainability, allowing them to
                learn and work alongside professionals in the tourism industry.
              </p>
              <p>
                Our team organises tours and adventures tailored to your needs — from half-day to multi-city tours
                throughout Peru and parts of Bolivia: adventure treks, Amazon Jungle expeditions and alternative
                expeditions to organic farms. We also offer downhill mountain biking, horseback riding, climbing and
                paragliding in the Sacred Valley of the Incas.
              </p>
            </div>
            <div className="rounded-img reveal" style={{ aspectRatio: "4/3" }}>
              <img src="/img/2025/01/inca-jungle-trail-2.jpg" alt="Inca Jungle Trail" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className="grid grid--3">
            <div className="card reveal">
              <div className="feature__ico" style={{ background: "var(--c-mist)", color: "var(--c-primary)" }}>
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
              <h3>Our vision</h3>
              <ul className="list-check">
                <li>High-quality, personalised, eco-friendly tours with experienced local guides</li>
                <li>A conscientious attitude of preservation toward our indigenous culture and environment</li>
                <li>Inspiring others toward a greener, more sustainable planet</li>
              </ul>
            </div>
            <div className="card reveal">
              <div className="feature__ico" style={{ background: "var(--c-mist)", color: "var(--c-primary)" }}>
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
              <h3>Our commitment</h3>
              <ul className="list-check">
                <li>Operate with honesty and integrity</li>
                <li>Fair prices for customers, fair salaries for staff</li>
                <li>Broaden the linguistic and cultural knowledge of our guides</li>
                <li>Responsible travel with minimal environmental impact</li>
                <li>An office furnished with recycled materials and previously used furniture</li>
                <li>A percentage of profits for reforestation of native flora in Peru</li>
              </ul>
            </div>
            <div className="card reveal">
              <div className="feature__ico" style={{ background: "var(--c-mist)", color: "var(--c-primary)" }}>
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
              <h3>Our values</h3>
              <ul className="list-check">
                <li>
                  <b>Experience</b> — honest, reliable advice from many years in travel
                </li>
                <li>
                  <b>Being unique</b> — genuinely green projects and alternative tours
                </li>
                <li>
                  <b>Professionalism</b> — in a down-to-earth manner
                </li>
                <li>
                  <b>Dedication</b> — to our planet and cultural traditions
                </li>
                <li>
                  <b>Caring for customers</b> — a positively unforgettable experience
                </li>
                <li>
                  <b>Family</b> — we treat our team with respect and appreciation
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <div>
              <span className="eyebrow">When you book with us</span>
              <h2>Simple, secure and reliable</h2>
            </div>
          </div>
          <div className="grid grid--3">
            <div className="highlight reveal">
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
              <div>
                <strong>Secure online booking</strong>
                <span>Easy and encrypted. We also accept PayPal, Western Union and ABN AMRO Bank (Netherlands).</span>
              </div>
            </div>
            <div className="highlight reveal">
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
              <div>
                <strong>Guaranteed departures</strong>
                <span>
                  All tour departures are guaranteed, except in unforeseen circumstances (see Terms &amp; Conditions).
                </span>
              </div>
            </div>
            <div className="highlight reveal">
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
              </svg>
              <div>
                <strong>Punctual schedules</strong>
                <span>We promise to be punctual with our schedules.</span>
              </div>
            </div>
            <div className="highlight reveal">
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
              <div>
                <strong>24-hour emergency support</strong>
                <span>We provide a local cell phone during your trip (some exceptions apply).</span>
              </div>
            </div>
            <div className="highlight reveal">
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
              <div>
                <strong>Free walking tour of Cusco</strong>
                <span>On request with any tour — with one of our professional multilingual guides.</span>
              </div>
            </div>
            <div className="highlight reveal">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                <path d="M13 5v2M13 17v2M13 11v2" />
              </svg>
              <div>
                <strong>Tickets arranged</strong>
                <span>We can also arrange your airline, train and bus tickets. Just ask!</span>
              </div>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: "44px" }} className="reveal">
            <Link className="btn btn--outline" href="/a/who-we-are">
              Learn more about who we are{" "}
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

      <Cta />
    </>
  );
}
