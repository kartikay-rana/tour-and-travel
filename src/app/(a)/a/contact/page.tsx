import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact our team in Cusco by WhatsApp, phone or email to plan your Machu Picchu trek or Peru tour. +51 993 365 936",
};

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <img src="/img/2023/09/cusco-peru.jpg" alt="" fetchPriority="high" />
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
            <span>Contact Us</span>
          </nav>
          <span className="eyebrow">Contact us</span>
          <h1>Let’s plan your Peru adventure</h1>
          <p>
            Tell us where you’d like to go, your dates and how you like to travel. Our team in Cusco will help you shape
            the trip.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split split--top" style={{ gridTemplateColumns: "1fr 1.35fr" }}>
            <div className="reveal">
              <span className="eyebrow">Get in touch</span>
              <h2>Talk to a local expert</h2>
              <p className="lead">
                The quickest way to reach us is WhatsApp. You can also call, email or visit our office in Cusco.
              </p>
              <div className="contact-cards" style={{ marginTop: "28px" }}>
                <a className="contact-card" href="https://wa.me/51993365936" target="_blank" rel="noopener">
                  <span className="ico ico--wa">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.4-8.4Z" />
                    </svg>
                  </span>
                  <div>
                    <small>WhatsApp</small>
                    <strong>+51 993 365 936</strong>
                  </div>
                </a>{" "}
                <a className="contact-card" href="tel:+51993365936">
                  <span className="ico">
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
                    <small>Call an expert</small>
                    <strong>+51 993 365 936</strong>
                  </div>
                </a>{" "}
                <a className="contact-card" href="mailto:info@greenperuadventures.com">
                  <span className="ico">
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
                  </span>
                  <div>
                    <small>Email address</small>
                    <strong>info@greenperuadventures.com</strong>
                  </div>
                </a>
                <div className="contact-card">
                  <span className="ico">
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
                    <small>Office location</small>
                    <strong>APV Villa Paccarectambo D-24, Huancaro, Santiago, Cusco – Peru</strong>
                  </div>
                </div>
              </div>
              <div className="socials" style={{ marginTop: "28px" }}>
                <a
                  href="https://web.facebook.com/green.peru.adventures/"
                  target="_blank"
                  rel="noopener"
                  aria-label="Facebook"
                  style={{ borderColor: "var(--c-line)", color: "var(--c-forest)" }}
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
                  style={{ borderColor: "var(--c-line)", color: "var(--c-forest)" }}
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
                <a
                  href="https://x.com/Green_Peru"
                  target="_blank"
                  rel="noopener"
                  aria-label="X (Twitter)"
                  style={{ borderColor: "var(--c-line)", color: "var(--c-forest)" }}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
                  </svg>
                </a>{" "}
                <a
                  href="https://www.youtube.com/@greenperuadventures1169"
                  target="_blank"
                  rel="noopener"
                  aria-label="YouTube"
                  style={{ borderColor: "var(--c-line)", color: "var(--c-forest)" }}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15V9l5.8 3-5.8 3Z" />
                  </svg>
                </a>
              </div>
            </div>
            <div
              className="card reveal"
              style={{ padding: "clamp(24px,4vw,44px)", boxShadow: "var(--shadow-lg)", border: "0" }}
            >
              <h2 style={{ fontSize: "1.6rem" }}>Have questions? Feel free to write us</h2>
              <p style={{ color: "var(--c-muted)", marginBottom: "28px" }}>
                Share a few details and we’ll get back to you with ideas and availability.
              </p>
              <form className="form" data-demo="">
                <div className="field">
                  <label htmlFor="f-name">Full name</label>
                  <input id="f-name" name="name" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="f-email">Email</label>
                  <input id="f-email" type="email" name="email" autoComplete="email" required />
                </div>
                <div className="field">
                  <label htmlFor="f-phone">
                    Phone / WhatsApp <i>(optional)</i>
                  </label>
                  <input id="f-phone" type="tel" name="phone" autoComplete="tel" />
                </div>
                <div className="field">
                  <label htmlFor="f-country">
                    Country <i>(optional)</i>
                  </label>
                  <input id="f-country" name="country" autoComplete="country-name" />
                </div>
                <div className="field field--full">
                  <label htmlFor="f-tour">Tour of interest</label>
                  <select id="f-tour" name="tour">
                    <option value="">Not sure yet — help me choose</option>
                    <optgroup label="Machu Picchu">
                      <option>Salkantay Trek to Machu Picchu 5D/4N</option>
                      <option>Inca Jungle Trail to Machu Picchu 4D/3N</option>
                      <option>Llama Lares Trek to Machu Picchu 4D/3N</option>
                      <option>Lares Valley Trek to Machu Picchu 4D/3N</option>
                      <option>Classic Inca Trail 4D/3N</option>
                      <option>Short Classic Inca Trail 2D/1N</option>
                      <option>Machu Picchu by train</option>
                    </optgroup>
                    <optgroup label="More of Peru">
                      <option>Tours around Cusco</option>
                      <option>Arequipa &amp; Colca Canyon</option>
                      <option>Puno &amp; Lake Titicaca</option>
                      <option>Amazon (Puerto Maldonado / Manu)</option>
                      <option>Peru &amp; Bolivia package</option>
                    </optgroup>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="f-date">Preferred start date</label>
                  <input id="f-date" type="date" name="date" />
                </div>
                <div className="field">
                  <label htmlFor="f-pax">Number of travellers</label>
                  <input id="f-pax" type="number" min="1" defaultValue="2" name="travellers" />
                </div>
                <div className="field field--full">
                  <label htmlFor="f-msg">Message</label>
                  <textarea
                    id="f-msg"
                    name="message"
                    placeholder="Tell us about your plans, fitness level, special requests…"
                  ></textarea>
                </div>
                <label className="consent">
                  <input type="checkbox" required /> I agree to the{" "}
                  <a href="https://www.greenperuadventures.com/privacy-policy/">Privacy Policy</a> and{" "}
                  <a href="https://www.greenperuadventures.com/terms-conditions/">Terms &amp; Conditions</a>.
                </label>
                <div className="field--full">
                  <button className="btn btn--block" type="submit">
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
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section section--cream"
        style={{ paddingTop: "0", background: "linear-gradient(#fff 0 50%, var(--c-cream) 50%)" }}
      >
        <div className="container">
          <div className="map reveal">
            <iframe
              title="Green Peru Adventures office location in Cusco"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Huancaro%2C%20Santiago%2C%20Cusco%2C%20Peru&z=14&output=embed"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
