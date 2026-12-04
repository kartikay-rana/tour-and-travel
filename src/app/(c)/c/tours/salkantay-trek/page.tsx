import Link from "next/link";
import type { Metadata } from "next";
import TourBody from "@/designs/c/TourBody";

export const metadata: Metadata = {
  title: "Salkantay Trek to Machu Picchu 5 Days / 4 Nights",
  description:
    "Hike the Salkantay Trek to Machu Picchu in 5 days: Humantay Lagoon, the 4,600 m Salkantay Pass, cloud forest and a guided tour of Machu Picchu. From US$780.",
};

export default function Page() {
  return (
    <>
      <section className="wrap ttop">
        <div className="crumb">
          <Link href="/c">Home</Link> › <Link href="/c#tours">Machu Picchu treks</Link> › Salkantay Trek
        </div>
        <div className="tgal">
          <a href="/img/2025/05/salkantay-mountain.jpg" data-lightbox="">
            <img src="/img/2025/05/salkantay-mountain.jpg" alt="Trail to Salkantay" fetchPriority="high" />
          </a>{" "}
          <a href="/img/2025/05/Salkantay-Trek.jpg" data-lightbox="">
            <img src="/img/2025/05/Salkantay-Trek.jpg" alt="Humantay Lagoon" />
          </a>{" "}
          <a href="/img/2017/06/salkantya-trek-5-days.jpg" data-lightbox="">
            <img src="/img/2017/06/salkantya-trek-5-days.jpg" alt="Salkantay Trek" />
          </a>{" "}
          <a href="/img/2025/01/Machu-Picchu-.jpg" data-lightbox="">
            <img src="/img/2025/01/Machu-Picchu-.jpg" alt="Machu Picchu" />
          </a>
        </div>
        <div className="ttitle">
          <div>
            <span className="tag">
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
              </svg>{" "}
              Alternative trek to Machu Picchu
            </span>
            <h1>Salkantay Trek to Machu Picchu</h1>
          </div>
        </div>
        <div className="tchips">
          <span>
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
          </span>{" "}
          <span>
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
            </svg>{" "}
            Highest point 4,600 m
          </span>{" "}
          <span>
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
            </svg>{" "}
            approx. 60 km
          </span>{" "}
          <span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3.5 21 14 3M20.5 21 10 3M15.5 21 12 15l-3.5 6M2 21h20" />
            </svg>{" "}
            Camping + hostel
          </span>{" "}
          <span>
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
            </svg>{" "}
            Hotel pick-up in Cusco
          </span>
        </div>
      </section>
      <section className="wrap tlay">
        <div>
          <TourBody />
        </div>
        <aside className="side">
          <div className="book">
            <small>From, per person (group of 4)</small>{" "}
            <strong>
              US$780 <span>/ person</span>
            </strong>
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
                Vegetarian &amp; special diets at no extra cost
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
                60% deposit, balance on arrival in Cusco
              </li>
            </ul>
            <Link className="btn" href="/c/contact">
              Enquire about this tour{" "}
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
          <div className="help">
            <img src="/img/2016/05/roland-leonardo.jpg" alt="Roland Leonardo" />
            <div>
              <small>Talk to an expert</small>
              <b>+51 993 365 936</b>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
