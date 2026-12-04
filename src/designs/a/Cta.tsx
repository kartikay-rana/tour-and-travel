import Link from "next/link";

export default function Cta() {
  return (
    <>
      <section className="section" style={{ paddingTop: "0" }}>
        <div className="container">
          <div className="cta-band reveal">
            <img src="/img/2025/01/lares.jpg" alt="" loading="lazy" />
            <div>
              <span className="eyebrow">Plan your Peru adventure</span>
              <h2>Tell us your dates. We’ll shape the trip around you.</h2>
              <p>
                Every service we offer can be tailored to your needs — from a single day hike to a multi-city journey
                through Peru and Bolivia. Talk to our team in Cusco.
              </p>
            </div>
            <div className="cta-band__actions">
              <Link className="btn btn--white" href="/a/contact">
                Send an enquiry{" "}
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
              <a className="btn btn--wa" href="https://wa.me/51993365936" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.4-8.4Z" />
                </svg>{" "}
                WhatsApp +51 993 365 936
              </a>{" "}
              <small>Or email info@greenperuadventures.com</small>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
