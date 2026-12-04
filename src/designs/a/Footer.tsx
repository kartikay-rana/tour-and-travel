import Link from "next/link";

export default function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link className="logo" href="/a">
                <img src="/img/2022/12/gpa-logo.png" alt="" width="46" height="50" />{" "}
                <span className="logo__text">
                  <span className="logo__name">
                    Green <span>Peru</span> Adventures
                  </span>
                  <span className="logo__tag">Let your adventure begin</span>
                </span>
              </Link>
              <p>
                Cusco-based travel agency specialising in adventure treks to Machu Picchu and holiday tours all over
                Peru — built on social responsibility, integrity and cultural awareness.
              </p>
              <div className="socials">
                <a
                  href="https://web.facebook.com/green.peru.adventures/"
                  target="_blank"
                  rel="noopener"
                  aria-label="Facebook"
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
                <a href="https://x.com/Green_Peru" target="_blank" rel="noopener" aria-label="X (Twitter)">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
                  </svg>
                </a>{" "}
                <a
                  href="https://www.youtube.com/@greenperuadventures1169"
                  target="_blank"
                  rel="noopener"
                  aria-label="YouTube"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15V9l5.8 3-5.8 3Z" />
                  </svg>
                </a>
              </div>
              <a
                className="footer-partner"
                href="https://www.reisnaarperu.com/"
                target="_blank"
                rel="noopener"
                lang="nl"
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
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10Z" />
                </svg>{" "}
                Nederlandse website: reisnaarperu.com
              </a>
            </div>
            <div>
              <h4>Company</h4>
              <ul className="footer-links">
                <li>
                  <Link href="/a/who-we-are">Who We Are</Link>
                </li>
                <li>
                  <Link href="/a/why-with-us">Why with Us</Link>
                </li>
                <li>
                  <Link href="/a/tours">Tours</Link>
                </li>
                <li>
                  <Link href="/a/information-about-peru">Information About Peru</Link>
                </li>
                <li>
                  <Link href="/a/blog">Blog</Link>
                </li>
                <li>
                  <Link href="/a/contact">Contact Us</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4>Popular tours</h4>
              <ul className="footer-links">
                <li>
                  <Link href="/a/tours/salkantay-trek">Salkantay Trek – 5 Days</Link>
                </li>
                <li>
                  <a href="https://www.greenperuadventures.com/tour/inca-jungle-trail-to-machu-picchu-in-4-days-and-3-nights/">
                    Inca Jungle Trail – 4 Days
                  </a>
                </li>
                <li>
                  <a href="https://www.greenperuadventures.com/tour/llama-lares-trek-to-machu-picchu-4-days-3-nights/">
                    Llama Lares Trek – 4 Days
                  </a>
                </li>
                <li>
                  <a href="https://www.greenperuadventures.com/tour/lares-valley-trek-to-machu-picchu-4-days-3-nights/">
                    Lares Valley Trek – 4 Days
                  </a>
                </li>
                <li>
                  <Link href="/a/tours#inca-trail">Classic Inca Trail</Link>
                </li>
              </ul>
              <h4 style={{ marginTop: "28px" }}>Useful links</h4>
              <ul className="footer-links">
                <li>
                  <a href="https://www.greenperuadventures.com/our-availabilities-and-departure-dates/">
                    Availability &amp; Departure Dates
                  </a>
                </li>
                <li>
                  <a href="https://www.greenperuadventures.com/free-walking-tour-cusco/">Free Walking Tour Cusco</a>
                </li>
                <li>
                  <a href="https://www.greenperuadventures.com/tourist-ticket-cusco-boleto-turistico/">
                    Cusco Tourist Ticket
                  </a>
                </li>
                <li>
                  <a href="https://www.greenperuadventures.com/hotel-reservations/">Hotel Reservations</a>
                </li>
                <li>
                  <a href="https://www.greenperuadventures.com/our-organization-and-proyectos/">
                    Our Organization &amp; Projects
                  </a>
                </li>
                <li>
                  <a href="https://www.greenperuadventures.com/our-recommend-restaurants/">Recommended Restaurants</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul className="footer-contact">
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
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
                  </svg>
                  <a href="tel:+51993365936">+51 993 365 936</a>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.4-8.4Z" />
                  </svg>
                  <a href="https://wa.me/51993365936" target="_blank" rel="noopener">
                    WhatsApp us
                  </a>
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
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                  <a href="mailto:info@greenperuadventures.com">info@greenperuadventures.com</a>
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
                    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>
                    APV Villa Paccarectambo D-24
                    <br />
                    Huancaro, Santiago, Cusco – Peru
                  </span>
                </li>
              </ul>
              <h4 style={{ marginTop: "28px" }}>Newsletter</h4>
              <form className="newsletter" data-demo="">
                <label className="sr-only" htmlFor="nl-email">
                  Email address
                </label>
                <input id="nl-email" type="email" placeholder="Your email address" required />
                <button className="btn" type="submit" aria-label="Subscribe">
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
              <p className="footer-note">
                Our latest updates &amp; news. By subscribing you agree to our{" "}
                <a href="https://www.greenperuadventures.com/privacy-policy/">Privacy Policy</a>.
              </p>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <span>© 2026 Green Peru Adventures E.I.R.L. · RUC 20564395529 · All rights reserved.</span>
            <nav aria-label="Legal">
              <a href="https://www.greenperuadventures.com/privacy-policy/">Privacy Policy</a>{" "}
              <a href="https://www.greenperuadventures.com/terms-conditions/">Terms &amp; Conditions</a>
            </nav>
          </div>
        </div>
      </footer>
      <a
        className="wa-float"
        href="https://wa.me/51993365936"
        target="_blank"
        rel="noopener"
        aria-label="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.4-8.4Z" />
        </svg>
      </a>
    </>
  );
}
