import Link from "next/link";

export default function Footer() {
  return (
    <>
      <div className="textile" aria-hidden="true"></div>
      <footer className="ftr">
        <div className="wrap">
          <div className="ftr__g">
            <div>
              <Link className="logo" href="/b">
                <img src="/img/2022/12/gpa-logo.png" alt="" width="44" height="48" />
                <span>
                  <b>Green Peru Adventures</b>
                  <small>Tour operator · Cusco, Peru</small>
                </span>
              </Link>
              <p>
                Cusco-based travel agency specialising in adventure treks to Machu Picchu and holiday tours all over
                Peru — with social responsibility, integrity and cultural awareness at our core.
              </p>
              <div className="soc">
                <a href="https://web.facebook.com/green.peru.adventures/" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5Z" />
                  </svg>
                </a>{" "}
                <a href="https://www.instagram.com/green_peru_adventures/" aria-label="Instagram">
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
                <a href="https://x.com/Green_Peru" aria-label="X">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
                  </svg>
                </a>{" "}
                <a href="https://www.youtube.com/@greenperuadventures1169" aria-label="YouTube">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15V9l5.8 3-5.8 3Z" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li>
                  <Link href="/b/who-we-are">Who We Are</Link>
                </li>
                <li>
                  <Link href="/b/why-with-us">Why with Us</Link>
                </li>
                <li>
                  <Link href="/b/tours">Tours</Link>
                </li>
                <li>
                  <Link href="/b/information-about-peru">Information About Peru</Link>
                </li>
                <li>
                  <Link href="/b/blog">Blog</Link>
                </li>
                <li>
                  <Link href="/b/contact">Contact Us</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4>Popular treks</h4>
              <ul>
                <li>
                  <Link href="/b/tours/salkantay-trek">Salkantay Trek – 5 Days</Link>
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
                  <a href="https://www.greenperuadventures.com/tour/classic-inca-trail-to-machu-picchu-4-days-3-nights/">
                    Classic Inca Trail – 4 Days
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li>+51 993 365 936 (phone &amp; WhatsApp)</li>
                <li>info@greenperuadventures.com</li>
                <li>APV Villa Paccarectambo D-24, Huancaro, Santiago, Cusco – Peru</li>
                <li>
                  <a href="https://www.reisnaarperu.com/" lang="nl">
                    Nederlandse website
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="ftr__b">
          <div className="wrap">
            <span>© 2026 Green Peru Adventures E.I.R.L. · RUC 20564395529</span>
            <nav>
              <a href="https://www.greenperuadventures.com/privacy-policy/">Privacy Policy</a>
              <a href="https://www.greenperuadventures.com/terms-conditions/">Terms &amp; Conditions</a>
            </nav>
          </div>
        </div>
      </footer>
      <a className="wa" href="https://wa.me/51993365936" aria-label="WhatsApp +51 993 365 936">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.4-8.4Z" />
        </svg>
      </a>
    </>
  );
}
