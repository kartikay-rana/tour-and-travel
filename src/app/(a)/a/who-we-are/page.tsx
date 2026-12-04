import Link from "next/link";
import type { Metadata } from "next";
import Cta from "@/designs/a/Cta";

export const metadata: Metadata = {
  title: "Who We Are",
  description:
    "Meet Green Peru Adventures: founded in Cusco in 2011 by Roland Leonardo. An official Peruvian company with a local team of tour professionals.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <img src="/img/2025/01/F-Lares-indig.jpg" alt="" fetchPriority="high" />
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
            <span>Who We Are</span>
          </nav>
          <span className="eyebrow">Who we are</span>
          <h1>A local team sharing our love of adventure</h1>
          <p>
            Founded in Cusco in 2011, Green Peru Adventures creates tours across Peru and Bolivia for travellers from
            all corners of the globe.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div className="reveal">
              <span className="eyebrow">Our story</span>
              <h2>From tour leader to tour operator</h2>
              <p>
                Roland Leonardo, the founder of Green Peru Adventures, has travelled extensively worldwide. It was
                through his travels that he developed a love for adventure. He worked throughout South America as a tour
                leader and quickly realised that the best way to experience a country is through adventure itself.
              </p>
              <p>
                Roland wanted to bring this ethos back to his native country, Peru, so he founded Green Peru Adventures
                in 2011. From the headquarters in Cusco, he now shares his love of adventure with people from all
                corners of the globe and is committed to making your holidays unforgettable.
              </p>
              <p>
                Roland is fluent in Spanish, Dutch, English and Portuguese. With his English-speaking staff he offers an
                impressive range of tours and all-inclusive packages in Peru and Bolivia. We also book airline, train
                and bus tickets.
              </p>
            </div>
            <div className="reveal">
              <div className="rounded-img" style={{ aspectRatio: "4/3" }}>
                <img src="/img/2025/01/lares.jpg" alt="Trekkers in the Lares Valley" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <div>
              <span className="eyebrow">What “green” means to us</span>
              <h2>Integrity, respect and a different angle</h2>
            </div>
          </div>
          <div className="grid grid--2">
            <div className="feature reveal" style={{ borderRadius: "var(--radius)" }}>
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
              <h3>Green means integrity</h3>
              <p>
                It’s a way of inspiring others to discover the world from a different angle whilst caring for the planet
                respectfully and sustainably.
              </p>
            </div>
            <div className="feature reveal" style={{ borderRadius: "var(--radius)" }}>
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
              <h3>Green means making a difference</h3>
              <p>Making a difference while travelling around Peru — and having a unique experience along the way.</p>
            </div>
          </div>
          <p
            className="reveal"
            style={{
              textAlign: "center",
              maxWidth: "720px",
              margin: "48px auto 0",
              fontSize: "1.1rem",
              fontStyle: "italic",
              color: "rgba(255,255,255,.8)",
            }}
          >
            «When you realise the value of all life, you dwell less on what is past and concentrate more on the
            preservation of the future.»{" "}
            <span
              style={{ display: "block", fontStyle: "normal", fontSize: ".9rem", marginTop: "8px", color: "#A8D58F" }}
            >
              — Dian Fossey
            </span>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">Our team</span>
              <h2>The people behind your trip</h2>
              <p className="lead">Native Cusqueños and tourism professionals who take care of the small details.</p>
            </div>
          </div>
          <div className="team">
            <article className="member reveal">
              <div className="member__photo">
                <img src="/img/2016/05/roland-leonardo.jpg" alt="Roland Leonardo" loading="lazy" />
              </div>
              <div className="member__body">
                <h3>Roland Leonardo Gamboa</h3>
                <span className="member__role">Founder &amp; General Manager</span>
                <p>
                  Former tour leader across South America. Founded Green Peru Adventures in 2011. Speaks Spanish, Dutch,
                  English and Portuguese.
                </p>
              </div>
            </article>
            <article className="member reveal">
              <div className="member__photo member__photo--initials">MS</div>
              <div className="member__body">
                <h3>Milagros Sumalave Gonzales</h3>
                <span className="member__role">Commercial Manager &amp; Operations Director</span>
                <p>
                  Tourism graduate of the Universidad Andina de Cusco. With the agency since 2015, she manages the
                  logistics of every tour.
                </p>
              </div>
            </article>
            <article className="member reveal">
              <div className="member__photo">
                <img src="/img/2026/07/Maribel-650x1024.jpeg" alt="Maribel Ramos Soto" loading="lazy" />
              </div>
              <div className="member__body">
                <h3>Maribel Ramos Soto</h3>
                <span className="member__role">Administrative &amp; Accounting Director</span>
                <p>
                  Professional accountant in Cusco, heading our administrative office since 2014 and ensuring accounting
                  and tax compliance.
                </p>
              </div>
            </article>
            <article className="member reveal">
              <div className="member__photo">
                <img src="/img/2026/07/Alex-herway.jpeg" alt="Alex Augusto Herhuay Porcel" loading="lazy" />
              </div>
              <div className="member__body">
                <h3>Alex Augusto Herhuay Porcel</h3>
                <span className="member__role">Professional Tour Guide</span>
                <p>
                  Born in Calca in the Sacred Valley. 18 years in traditional and adventure tourism — he has completed
                  the Inca Trail over 500 times.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className="split split--top">
            <div className="reveal">
              <span className="eyebrow">Company information</span>
              <h2>An official Peruvian company</h2>
              <p>
                Green Peru Adventures is obligated to follow Peruvian law and bases its general conditions on said law.
              </p>
              <div className="facts" style={{ marginTop: "28px" }}>
                <div className="fact">
                  <small>Company</small>
                  <strong>Green Peru Adventures E.I.R.L.</strong>
                </div>
                <div className="fact">
                  <small>Registration / RUC</small>
                  <strong>20564395529</strong>
                </div>
                <div className="fact">
                  <small>General Manager</small>
                  <strong>Roland Leonardo Gamboa</strong>
                </div>
                <div className="fact">
                  <small>Address</small>
                  <strong>APV Villa Paccarectambo D-24, Huancaro, Santiago, Cusco</strong>
                </div>
              </div>
              <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
                <a
                  href="/img/2025/01/licencia-gpa.jpg"
                  className="rounded-img"
                  style={{ width: "120px", border: "1px solid var(--c-line)" }}
                  target="_blank"
                  rel="noopener"
                >
                  <img src="/img/2025/01/licencia-gpa.jpg" alt="Operating licence" loading="lazy" />
                </a>{" "}
                <a
                  href="/img/2025/01/dircetur-gpa.jpg"
                  className="rounded-img"
                  style={{ width: "120px", border: "1px solid var(--c-line)" }}
                  target="_blank"
                  rel="noopener"
                >
                  <img src="/img/2025/01/dircetur-gpa.jpg" alt="DIRCETUR registration" loading="lazy" />
                </a>
              </div>
            </div>
            <div className="quote-block reveal">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M9.6 6C6.1 7.3 4 10.2 4 13.9V18h6v-6H7c0-2.3 1.3-4 3.4-4.7L9.6 6Zm10 0C16.1 7.3 14 10.2 14 13.9V18h6v-6h-3c0-2.3 1.3-4 3.4-4.7L19.6 6Z" />
              </svg>
              <h3 style={{ color: "#fff", fontSize: "1.15rem" }}>Testimonial for Roland Leonardo</h3>
              <p>
                “When I returned to Colombia, I left my motorcycle in Cusco with a person I hardly knew… for 45 days, he
                looked after my bike and gear for me. When I returned… everything was just as I left it. I owe Leo a
                lot, and he refused to allow me to pay him anything for his time. Thanks Leo. You are an honest and
                trustworthy friend and I am fortunate to have met you.”
              </p>
              <cite>Tim Dzaman — terranovaexpedition.ca</cite>
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: "var(--section)" }}></div>
      <Cta />
    </>
  );
}
