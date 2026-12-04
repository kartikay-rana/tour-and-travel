import Link from "next/link";
import type { Metadata } from "next";
import CtaBand from "@/designs/b/CtaBand";

export const metadata: Metadata = {
  title: "Peru Tours & Trips",
  description:
    "Inca Trail and alternative treks to Machu Picchu, day adventures around Cusco, and extension tours to Arequipa, Lake Titicaca, Nazca and the Amazon.",
};

export default function Page() {
  return (
    <>
      <section className="phero">
        <img src="/img/2025/01/Machu-Picchu-.jpg" alt="" fetchPriority="high" />
        <div className="wrap">
          <div className="crumb">
            <Link href="/b">Home</Link> / Tours
          </div>
          <span className="eyebrow">Peru tours &amp; trips</span>
          <h1>Explore Peru’s wonders</h1>
          <p>
            From Inca trails to Amazon expeditions — every tour can be tailored to your dates, pace and travel style.
          </p>
        </div>
      </section>
      <nav className="jump" aria-label="Tour categories">
        <div className="wrap">
          <a href="#machu-picchu-treks">Machu Picchu Treks</a>
          <a href="#inca-trail">Inca Trail</a>
          <a href="#cusco">Around Cusco</a>
          <a href="#beyond-cusco">Beyond Cusco</a>
        </div>
      </nav>
      <section className="sec">
        <div className="wrap">
          <div className="tgroup" id="machu-picchu-treks">
            <div className="head">
              <div>
                <span className="eyebrow">Machu Picchu</span>
                <h2>Alternative treks to Machu Picchu</h2>
                <p className="lead">
                  Quieter routes through Andean communities, high passes and cloud forest — all ending with a guided
                  visit to Machu Picchu.
                </p>
              </div>
            </div>
            <div className="tgrid">
              <Link className="tc" href="/b/tours/salkantay-trek">
                <div className="tc__img">
                  <img src="/img/2025/05/Salkantay-Trek.jpg" alt="Salkantay Trek to Machu Picchu" loading="lazy" />
                  <span className="tc__d">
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
                  </span>
                </div>
                <div className="tc__b">
                  <small>Alternative trek</small>
                  <h3>Salkantay Trek to Machu Picchu</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$780</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </Link>
              <a
                className="tc"
                href="https://www.greenperuadventures.com/tour/inca-jungle-trail-to-machu-picchu-in-4-days-and-3-nights/"
              >
                <div className="tc__img">
                  <img
                    src="/img/2025/01/Inca-junge-trail-abi.jpg"
                    alt="Inca Jungle Trail to Machu Picchu"
                    loading="lazy"
                  />
                  <span className="tc__d">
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
                    4 Days / 3 Nights
                  </span>
                </div>
                <div className="tc__b">
                  <small>Bike &amp; hike</small>
                  <h3>Inca Jungle Trail to Machu Picchu</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$560</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
              <a
                className="tc"
                href="https://www.greenperuadventures.com/tour/llama-lares-trek-to-machu-picchu-4-days-3-nights/"
              >
                <div className="tc__img">
                  <img src="/img/2018/10/facebook.2.jpg" alt="Llama Lares Trek to Machu Picchu" loading="lazy" />
                  <span className="tc__d">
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
                    4 Days / 3 Nights
                  </span>
                </div>
                <div className="tc__b">
                  <small>Culture trek</small>
                  <h3>Llama Lares Trek to Machu Picchu</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$760</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
              <a
                className="tc"
                href="https://www.greenperuadventures.com/tour/lares-valley-trek-to-machu-picchu-4-days-3-nights/"
              >
                <div className="tc__img">
                  <img
                    src="/img/2025/01/lares-valley-trail.jpg"
                    alt="Lares Valley Trek to Machu Picchu"
                    loading="lazy"
                  />
                  <span className="tc__d">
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
                    4 Days / 3 Nights
                  </span>
                </div>
                <div className="tc__b">
                  <small>Culture trek</small>
                  <h3>Lares Valley Trek to Machu Picchu</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$740</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
            </div>
            <div className="ctiles">
              <a className="ctile" href="https://www.greenperuadventures.com/types/train-to-machu-picchu/">
                <img src="/img/2017/06/tour-to-machu-picchu-2-days-01.jpg" alt="" loading="lazy" />
                <span>
                  <b>Tours by Train to Machu Picchu</b>
                  <small>Visit Machu Picchu without the trek</small>
                </span>
              </a>
              <a className="ctile" href="https://www.greenperuadventures.com/types/combined-tours-to-machu-picchu/">
                <img src="/img/2016/05/paragliding-sacred-valley.jpg" alt="" loading="lazy" />
                <span>
                  <b>Combined Tours to Machu Picchu</b>
                  <small>Machu Picchu plus more of Cusco</small>
                </span>
              </a>
              <a className="ctile" href="https://www.greenperuadventures.com/types/adventure-treks/">
                <img src="/img/2016/05/choquequirao-trek-4-days.jpg" alt="" loading="lazy" />
                <span>
                  <b>Treks in Cusco</b>
                  <small>Multi-day treks in the region</small>
                </span>
              </a>
            </div>
          </div>
          <div className="tgroup" id="inca-trail">
            <div className="head">
              <div>
                <span className="eyebrow">The original route</span>
                <h2>Inca Trails to Machu Picchu</h2>
                <p className="lead">
                  One of the most iconic trekking routes in the world — ancient Inca pathways, cloud forests, mountain
                  passes and archaeological sites.
                </p>
              </div>
            </div>
            <div className="tgrid">
              <a
                className="tc"
                href="https://www.greenperuadventures.com/tour/classic-inca-trail-to-machu-picchu-4-days-3-nights/"
              >
                <div className="tc__img">
                  <img
                    src="/img/2016/05/classic-inca-trail-4-days.jpg"
                    alt="Classic Inca Trail to Machu Picchu"
                    loading="lazy"
                  />
                  <span className="tc__d">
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
                    4 Days / 3 Nights
                  </span>
                </div>
                <div className="tc__b">
                  <small>Inca Trail</small>
                  <h3>Classic Inca Trail to Machu Picchu</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$890</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
              <a
                className="tc"
                href="https://www.greenperuadventures.com/tour/short-classic-inca-trail-to-machu-picchu-2-days-1-night/"
              >
                <div className="tc__img">
                  <img
                    src="/img/2016/05/short-inca-trail-machu-picchu-2-day.jpg"
                    alt="Short Classic Inca Trail to Machu Picchu"
                    loading="lazy"
                  />
                  <span className="tc__d">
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
                    2 Days / 1 Night
                  </span>
                </div>
                <div className="tc__b">
                  <small>Inca Trail</small>
                  <h3>Short Classic Inca Trail to Machu Picchu</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$580</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
              <a
                className="tc"
                href="https://www.greenperuadventures.com/tour/original-inca-amazon-trail-to-machu-picchu-4-days-3-nights/"
              >
                <div className="tc__img">
                  <img
                    src="/img/2016/05/patallacta-peru.jpg"
                    alt="Original Inca Amazon Trail to Machu Picchu"
                    loading="lazy"
                  />
                  <span className="tc__d">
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
                    4 Days / 3 Nights
                  </span>
                </div>
                <div className="tc__b">
                  <small>Inca Trail</small>
                  <h3>Original Inca Amazon Trail to Machu Picchu</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$660</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
            </div>
          </div>
          <div className="tgroup" id="cusco">
            <div className="head">
              <div>
                <span className="eyebrow">Around Cusco</span>
                <h2>Day tours &amp; adventures around Cusco</h2>
                <p className="lead">
                  Make the most of your time in Cusco and the Sacred Valley — on foot, by bike, on horseback or in the
                  air.
                </p>
              </div>
            </div>
            <div className="tgrid">
              <a className="tc" href="https://www.greenperuadventures.com/tour/inti-punku-hike/">
                <div className="tc__img">
                  <img
                    src="/img/2023/09/inti-punku-1.jpg"
                    alt="Full Day Hiking to the Sun Gate (Inti Punku)"
                    loading="lazy"
                  />
                  <span className="tc__d">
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
                    Full day
                  </span>
                </div>
                <div className="tc__b">
                  <small>1 day trek</small>
                  <h3>Full Day Hiking to the Sun Gate (Inti Punku)</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$200</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
              <a
                className="tc"
                href="https://www.greenperuadventures.com/tour/paragliding-tandem-flight-over-the-sacred-valley/"
              >
                <div className="tc__img">
                  <img
                    src="/img/2016/05/paragliding-sacred-valley.jpg"
                    alt="Paragliding Tandem Flight over the Sacred Valley"
                    loading="lazy"
                  />
                </div>
                <div className="tc__b">
                  <small>Adventure</small>
                  <h3>Paragliding Tandem Flight over the Sacred Valley</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$130</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
              <a className="tc" href="https://www.greenperuadventures.com/tour/mountain-bike-1-day-to-maras-and-moray/">
                <div className="tc__img">
                  <img
                    src="/img/2016/05/maras-moray-bike-1-day.jpg"
                    alt="Full Day Mountain Bike Tour to Maras and Moray"
                    loading="lazy"
                  />
                  <span className="tc__d">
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
                    Full day
                  </span>
                </div>
                <div className="tc__b">
                  <small>Adventure</small>
                  <h3>Full Day Mountain Bike Tour to Maras and Moray</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$100</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
              <a className="tc" href="https://www.greenperuadventures.com/tour/horse-back-riding-around-cusco-4-hrs/">
                <div className="tc__img">
                  <img src="/img/2016/05/horse-riding-cusco.jpg" alt="Horseback Riding Around Cusco" loading="lazy" />
                  <span className="tc__d">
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
                    4 hours
                  </span>
                </div>
                <div className="tc__b">
                  <small>Adventure</small>
                  <h3>Horseback Riding Around Cusco</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$70</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
              <a className="tc" href="https://www.greenperuadventures.com/tour/full-day-fishing-tour-at-quinsa-cocha/">
                <div className="tc__img">
                  <img
                    src="/img/2018/06/34436367_10156232024997534_3306996514361966592_n.jpg"
                    alt="Full Day Fishing Tour at Quinsa Cocha"
                    loading="lazy"
                  />
                  <span className="tc__d">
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
                    Full day
                  </span>
                </div>
                <div className="tc__b">
                  <small>Adventure</small>
                  <h3>Full Day Fishing Tour at Quinsa Cocha</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$200</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
            </div>
            <div className="ctiles">
              <a className="ctile" href="https://www.greenperuadventures.com/types/classic-tours-cusco/">
                <img src="/img/2023/09/cusco-peru.jpg" alt="" loading="lazy" />
                <span>
                  <b>Classic Tours Around Cusco</b>
                  <small>City and Sacred Valley classics</small>
                </span>
              </a>
              <a className="ctile" href="https://www.greenperuadventures.com/types/adventure-1-day-trek-in-cusco/">
                <img src="/img/2017/06/rainbow-mountain-peru.jpg" alt="" loading="lazy" />
                <span>
                  <b>1 Day Treks in Cusco</b>
                  <small>Day hikes from Cusco</small>
                </span>
              </a>
              <a className="ctile" href="https://www.greenperuadventures.com/types/adventure-tours/">
                <img src="/img/2016/05/rafting-urubamba-river-1-day.jpg" alt="" loading="lazy" />
                <span>
                  <b>Adventure Tours Around Cusco</b>
                  <small>Biking, rafting, riding &amp; more</small>
                </span>
              </a>
            </div>
          </div>
          <div className="tgroup" id="beyond-cusco">
            <div className="head">
              <div>
                <span className="eyebrow">Beyond Cusco</span>
                <h2>Extension tours across Peru</h2>
                <p className="lead">
                  Combine Machu Picchu with the canyons of Arequipa, Lake Titicaca, the coast and the Amazon.
                </p>
              </div>
            </div>
            <div className="tgrid">
              <a
                className="tc"
                href="https://www.greenperuadventures.com/tour/traditional-colca-canyon-tour-from-arequipa-to-puno-3-days-2-nights/"
              >
                <div className="tc__img">
                  <img
                    src="/img/2018/05/Colca-Arequipa-Puno-3D.jpg"
                    alt="Colca Canyon Tour from Arequipa to Puno"
                    loading="lazy"
                  />
                  <span className="tc__d">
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
                    3 Days / 2 Nights
                  </span>
                </div>
                <div className="tc__b">
                  <small>Arequipa &amp; Colca</small>
                  <h3>Colca Canyon Tour from Arequipa to Puno</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$300</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
              <a
                className="tc"
                href="https://www.greenperuadventures.com/tour/traditional-colca-canyon-tour-from-puno-to-arequipa-3-days-2-nights/"
              >
                <div className="tc__img">
                  <img
                    src="/img/2018/05/Colca-3D-Puno-a-Arequipa.jpg"
                    alt="Colca Canyon Tour from Puno to Arequipa"
                    loading="lazy"
                  />
                  <span className="tc__d">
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
                    3 Days / 2 Nights
                  </span>
                </div>
                <div className="tc__b">
                  <small>Arequipa &amp; Colca</small>
                  <h3>Colca Canyon Tour from Puno to Arequipa</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$300</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
              <a
                className="tc"
                href="https://www.greenperuadventures.com/tour/colca-canyon-from-arequipa-puno-cusco-4-days-3-nights/"
              >
                <div className="tc__img">
                  <img
                    src="/img/2018/10/Giardino-Hike-Pictures-2.jpg"
                    alt="Colca Canyon from Arequipa – Puno – Cusco"
                    loading="lazy"
                  />
                  <span className="tc__d">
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
                    4 Days / 3 Nights
                  </span>
                </div>
                <div className="tc__b">
                  <small>Arequipa &amp; Colca</small>
                  <h3>Colca Canyon from Arequipa – Puno – Cusco</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$425</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
              <a
                className="tc"
                href="https://www.greenperuadventures.com/tour/colca-canyon-trek-3-days-2-nights-private/"
              >
                <div className="tc__img">
                  <img
                    src="/img/2018/10/Giardino-Hike-Pictures-4.jpg"
                    alt="Colca Canyon Trek (Private)"
                    loading="lazy"
                  />
                  <span className="tc__d">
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
                    3 Days / 2 Nights
                  </span>
                </div>
                <div className="tc__b">
                  <small>Trek</small>
                  <h3>Colca Canyon Trek (Private)</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$550</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
              <a
                className="tc"
                href="https://www.greenperuadventures.com/tour/expedition-to-the-manu-cultural-zone-5-days-4-nights/"
              >
                <div className="tc__img">
                  <img src="/img/2018/10/manu.jpg" alt="Expedition to the Manu Cultural Zone" loading="lazy" />
                  <span className="tc__d">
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
                  </span>
                </div>
                <div className="tc__b">
                  <small>Amazon</small>
                  <h3>Expedition to the Manu Cultural Zone</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$790</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
              <a className="tc" href="https://www.greenperuadventures.com/tour/ballestas-islands-tour/">
                <div className="tc__img">
                  <img src="/img/2018/12/ballestas.jpg" alt="Ballestas Islands Tour" loading="lazy" />
                </div>
                <div className="tc__b">
                  <small>Coast</small>
                  <h3>Ballestas Islands Tour</h3>
                  <div className="tc__f">
                    <span>
                      From <b>US$50</b>
                    </span>
                    <span className="tc__go">
                      View{" "}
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
                </div>
              </a>
            </div>
            <div className="ctiles">
              <a className="ctile" href="https://www.greenperuadventures.com/types/tour-to-arequipa/">
                <img src="/img/2016/05/arequipa-colca-canyon-3-days.jpg" alt="" loading="lazy" />
                <span>
                  <b>Tour to Arequipa &amp; Colca Canyon</b>
                  <small>Extension</small>
                </span>
              </a>
              <a className="ctile" href="https://www.greenperuadventures.com/types/tour-puno/">
                <img src="/img/2016/05/titicaca-lake-3-days.jpg" alt="" loading="lazy" />
                <span>
                  <b>Tour to Puno</b>
                  <small>Lake Titicaca</small>
                </span>
              </a>
              <a className="ctile" href="https://www.greenperuadventures.com/types/tour-to-nazca-and-lima/">
                <img src="/img/2016/05/nazca-peru.jpg" alt="" loading="lazy" />
                <span>
                  <b>Tour to Nazca &amp; Lima</b>
                  <small>Extension</small>
                </span>
              </a>
              <a className="ctile" href="https://www.greenperuadventures.com/types/jungle-expedition/">
                <img src="/img/2016/06/cocha_perdida_1.jpg" alt="" loading="lazy" />
                <span>
                  <b>Ecotourism in Puerto Maldonado</b>
                  <small>Jungle expedition</small>
                </span>
              </a>
              <a className="ctile" href="https://www.greenperuadventures.com/types/manu-reserve/">
                <img src="/img/2016/05/manu-peru-3-days.jpg" alt="" loading="lazy" />
                <span>
                  <b>Manu Biosphere Reserve</b>
                  <small>Amazon</small>
                </span>
              </a>
              <a className="ctile" href="https://www.greenperuadventures.com/types/tour-packages/">
                <img src="/img/2016/05/lima-peru-16-days.jpg" alt="" loading="lazy" />
                <span>
                  <b>Peru &amp; Bolivia Packages</b>
                  <small>Multi-day tour packages</small>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
