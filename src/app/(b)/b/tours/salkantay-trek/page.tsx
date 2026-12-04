import Link from "next/link";
import type { Metadata } from "next";
import TourBody from "@/designs/b/TourBody";

export const metadata: Metadata = {
  title: "Salkantay Trek to Machu Picchu 5 Days / 4 Nights",
  description:
    "Hike the Salkantay Trek to Machu Picchu in 5 days: Humantay Lagoon, the 4,600 m Salkantay Pass, cloud forest and a guided tour of Machu Picchu. From US$780.",
};

export default function Page() {
  return (
    <>
      <section className="thero">
        <img src="/img/2025/05/salkantay-mountain.jpg" alt="Trail towards snow-capped Salkantay" fetchPriority="high" />
        <div className="wrap">
          <div className="crumb">
            <Link href="/b">Home</Link> / <Link href="/b#treks">Treks to Machu Picchu</Link> / Salkantay
          </div>
          <span className="kicker">Alternative trek to Machu Picchu</span>
          <h1>Salkantay Trek to Machu Picchu</h1>
          <p>
            From Cusco to Machu Picchu through valleys, grasslands, snow-covered passes, cloud forest and steamy jungle
            — one of the most spectacular and varied hikes around Cusco.
          </p>
        </div>
      </section>
      <div className="facts">
        <div>
          <small>Duration</small>
          <b>5 Days / 4 Nights</b>
        </div>
        <div>
          <small>From</small>
          <b>US$780 p.p.</b>
        </div>
        <div>
          <small>Highest point</small>
          <b>4,600 m</b>
        </div>
        <div>
          <small>Distance</small>
          <b>approx. 60 km</b>
        </div>
        <div>
          <small>Accommodation</small>
          <b>Camping + hostel</b>
        </div>
      </div>
      <div className="textile" aria-hidden="true"></div>
      <section className="sec">
        <div className="wrap tlay">
          <div>
            <nav className="tnav" aria-label="On this page">
              <a href="#overview">Overview</a>
              <a href="#itinerary">Itinerary</a>
              <a href="#included">Included</a>
              <a href="#prices">Prices</a>
              <a href="#gallery">Gallery</a>
            </nav>
            <TourBody />
          </div>
          <aside className="side">
            <div className="book">
              <div className="book__in">
                <small>From, per person (group of 4)</small> <strong>US$780</strong>
                <ul>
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
                    Machu Picchu ticket, train &amp; guide included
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
                    Special diets at no extra cost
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
                    60% deposit, balance in Cusco
                  </li>
                </ul>
                <Link className="btn btn--sun" href="/b/contact">
                  Enquire about this trek{" "}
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
                <a className="btn btn--wa" href="https://wa.me/51993365936">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.4-8.4Z" />
                  </svg>{" "}
                  Ask on WhatsApp
                </a>
              </div>
            </div>
            <div className="help">
              <img src="/img/2016/05/roland-leonardo.jpg" alt="Roland Leonardo" />
              <div>
                <small>Talk to an expert</small>
                <b>+51 993 365 936</b>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
