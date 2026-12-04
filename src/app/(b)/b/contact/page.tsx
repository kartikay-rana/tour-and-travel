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
      <section className="phero">
        <img src="/img/2023/09/cusco-peru.jpg" alt="" fetchPriority="high" />
        <div className="wrap">
          <div className="crumb">
            <Link href="/b">Home</Link> / Contact Us
          </div>
          <span className="eyebrow">Contact us</span>
          <h1>Let’s plan your Peru adventure</h1>
          <p>
            Tell us where you’d like to go, your dates and how you like to travel. Our team in Cusco will help you shape
            the trip.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split split--top">
          <div>
            <span className="eyebrow">Get in touch</span>
            <h2>Talk to a local expert</h2>
            <p className="lead">
              The quickest way to reach us is WhatsApp. You can also call, email or visit our office in Cusco.
            </p>
            <div className="clist">
              <a href="https://wa.me/51993365936">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.4-8.4Z" />
                </svg>
                <span>
                  <small>WhatsApp</small>+51 993 365 936
                </span>
              </a>{" "}
              <a href="tel:+51993365936">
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
                <span>
                  <small>Call an expert</small>+51 993 365 936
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
              </a>{" "}
              <a href="https://maps.google.com/?q=APV+Villa+Paccarectambo+D-24+Huancaro+Santiago+Cusco">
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
                  <small>Office — open in Google Maps</small>APV Villa Paccarectambo D-24, Huancaro, Santiago, Cusco –
                  Peru
                </span>
              </a>
            </div>
          </div>
          <form className="form" data-demo="">
            <h3>Have questions? Feel free to write us</h3>
            <div className="fld">
              <label htmlFor="cn">Full name</label>
              <input id="cn" autoComplete="name" required />
            </div>
            <div className="fld">
              <label htmlFor="ce">Email</label>
              <input id="ce" type="email" autoComplete="email" required />
            </div>
            <div className="fld">
              <label htmlFor="cp">Phone / WhatsApp</label>
              <input id="cp" type="tel" autoComplete="tel" />
            </div>
            <div className="fld">
              <label htmlFor="cc">Country</label>
              <input id="cc" autoComplete="country-name" />
            </div>
            <div className="fld fld--w">
              <label htmlFor="ct">Tour of interest</label>
              <select id="ct">
                <option>Not sure yet — help me choose</option>
                <option>Salkantay Trek 5D/4N</option>
                <option>Inca Jungle Trail 4D/3N</option>
                <option>Llama Lares Trek 4D/3N</option>
                <option>Lares Valley Trek 4D/3N</option>
                <option>Classic Inca Trail 4D/3N</option>
                <option>Short Classic Inca Trail 2D/1N</option>
                <option>Machu Picchu by train</option>
                <option>Tours around Cusco</option>
                <option>Arequipa &amp; Colca Canyon</option>
                <option>Puno &amp; Lake Titicaca</option>
                <option>Amazon (Puerto Maldonado / Manu)</option>
                <option>Peru &amp; Bolivia package</option>
              </select>
            </div>
            <div className="fld">
              <label htmlFor="cd">Preferred start date</label>
              <input id="cd" type="date" />
            </div>
            <div className="fld">
              <label htmlFor="cx">Travellers</label>
              <input id="cx" type="number" min="1" defaultValue="2" />
            </div>
            <div className="fld fld--w">
              <label htmlFor="cm">Message</label>
              <textarea id="cm" placeholder="Tell us about your plans, fitness level, special requests…"></textarea>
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
