import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Salkantay Trek to Machu Picchu 5 Days / 4 Nights",
  description:
    "Hike the Salkantay Trek to Machu Picchu in 5 days: Humantay Lagoon, the 4,600 m Salkantay Pass, cloud forest and a guided tour of Machu Picchu. From US$780.",
};

export default function Page() {
  return (
    <>
      <section className="tour-hero">
        <img
          src="/img/2025/05/salkantay-mountain.jpg"
          alt="Trail towards the snow-capped Salkantay mountain"
          width="1600"
          height="1068"
          fetchPriority="high"
        />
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
            <Link href="/a/tours">Tours</Link>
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
            <Link href="/a/tours#machu-picchu-treks">Alternative Treks</Link>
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
            <span>Salkantay Trek</span>
          </nav>
          <div className="tour-tags">
            <span>Alternative trek to Machu Picchu</span>
            <span>Camping + hostel</span>
          </div>
          <h1>Salkantay Trek to Machu Picchu</h1>
          <p>
            Trek from Cusco to Machu Picchu through valleys, grasslands, snow-covered areas, cloud forests and steamy
            jungle — one of the most spectacular and varied hikes around Cusco.
          </p>
        </div>
      </section>

      <div className="quickfacts">
        <div className="container">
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
                <path d="M12 6v6l4 2" />
              </svg>
              <div>
                <small>Duration</small>
                <strong>5 Days / 4 Nights</strong>
              </div>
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
                <path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4Z" />
                <circle cx="7.5" cy="7.5" r="1.5" />
              </svg>
              <div>
                <small>From</small>
                <strong>US$780 per person</strong>
              </div>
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
                <path d="m8 3 4 8 5-5 5 15H2L8 3Z" />
              </svg>
              <div>
                <small>Highest point</small>
                <strong>4,600 m a.s.l.</strong>
              </div>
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
                <circle cx="13" cy="4" r="2" />
                <path d="m7 21 3-6 3 2v4M10 15l1-6 4 3 3 1M11 9 8 10l-2 3" />
              </svg>
              <div>
                <small>Distance</small>
                <strong>approx. 60 km (35 mi)</strong>
              </div>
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
              <div>
                <small>Start / End</small>
                <strong>Cusco hotel pick-up</strong>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <section className="section" style={{ paddingTop: "48px" }}>
        <div className="container">
          <div className="tour-layout">
            <div>
              <nav className="tour-tabs" aria-label="Tour sections">
                <a href="#overview" className="is-active">
                  Overview
                </a>{" "}
                <a href="#itinerary">Itinerary</a> <a href="#included">Included</a> <a href="#prices">Prices</a>{" "}
                <a href="#gallery">Gallery</a> <a href="#before">Before you go</a>
              </nav>

              <div className="tour-section" id="overview">
                <h2>Overview</h2>
                <p>
                  A new and amazing trek! Come and hike Salkantay (“the savage one”). Experience Machu Picchu uniquely
                  and in a breathtaking way by trekking through diverse landscapes, including valleys, grasslands,
                  snow-covered areas, cloud forests, and steamy jungles.
                </p>
                <p>
                  The famous Salkantay Trek, recently named one of the best treks in the world by National Geographic
                  Adventure Travel Magazine, connects Cusco to Machu Picchu. It runs approximately 60 km (35 miles)
                  through the high Andean peaks, cloud forests, and steamy jungle.
                </p>
                <div className="highlights">
                  <div className="highlight">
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
                    </svg>
                    <div>
                      <strong>Salkantay Pass, 4,600 m</strong>
                      <span>Views of Salkantay peak (6,264 m)</span>
                    </div>
                  </div>
                  <div className="highlight">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 20c0-3 2-3 2-6s-2-3-2-6M12 20c0-3 2-3 2-6s-2-3-2-6M17 20c0-3 2-3 2-6s-2-3-2-6" />
                    </svg>
                    <div>
                      <strong>Humantay Lagoon &amp; hot springs</strong>
                      <span>Glacier lagoon and the Cocalmayo springs</span>
                    </div>
                  </div>
                  <div className="highlight">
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
                    <div>
                      <strong>Cloud forest &amp; jungle</strong>
                      <span>Coffee, banana and passion fruit farms</span>
                    </div>
                  </div>
                  <div className="highlight">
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
                    <div>
                      <strong>Guided Machu Picchu tour</strong>
                      <span>About 3 hours with your guide</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="tour-section" id="itinerary">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                    flexWrap: "wrap",
                    marginBottom: "20px",
                  }}
                >
                  <h2 style={{ margin: "0" }}>Full itinerary</h2>
                  <button className="btn btn--outline btn--sm" type="button" data-toggle-days="">
                    Expand all days
                  </button>
                </div>
                <div className="itinerary">
                  <details className="day" open>
                    <summary>
                      <span className="day__num">
                        <span>
                          <small>Day</small>1
                        </span>
                      </span>
                      <strong>
                        Cusco – Mollepata – Soraypampa{" "}
                        <span className="alt-chip">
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
                          4,200 m
                        </span>
                      </strong>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </summary>
                    <div className="day__body">
                      <p>
                        We pick you up from your hotel and depart Cusco between 04:30 and 05:00 am by private bus to
                        Mollepata (900 m a.s.l.), with panoramic views of the Apurimac River Valley and the snow-capped
                        Salkantay. At 08:00 am we have breakfast in Mollepata, then continue to Sayllapata (3,200 m),
                        where our support staff load the camping equipment onto horses and mules.
                      </p>
                      <p>
                        Around 10:00 am we begin a 3-hour walk to Soraypampa (3,850 m) for a Peruvian lunch at base
                        camp, then hike 3 hours to the beautiful Humantay Lagoon (4,200 m) — formed by glacier melt,
                        with a distinctive greenish colour. Around 05:30 pm we arrive at camp, where tents and dinner
                        are waiting.
                      </p>
                      <div className="day__meta">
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
                            <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                          </svg>{" "}
                          <b>Meals:</b> Breakfast, Lunch, Dinner
                        </span>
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
                          <b>Accommodation:</b> Camping
                        </span>
                      </div>
                    </div>
                  </details>
                  <details className="day">
                    <summary>
                      <span className="day__num">
                        <span>
                          <small>Day</small>2
                        </span>
                      </span>
                      <strong>
                        Soraypampa – Salkantay Pass – Huayracpunku – Chaullay{" "}
                        <span className="alt-chip">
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
                          4,600 m
                        </span>
                      </strong>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </summary>
                    <div className="day__body">
                      <p>
                        Today takes us from dry landscapes to snowy peaks to tropical areas. After breakfast at 06:00 am
                        we start the most challenging part of the trek, passing Salkantay Pampa and following the snowy
                        peaks of Umantay. Around 10:00 am we reach the highest point of the trek (4,600 m) with views of
                        the imposing Salkantay (6,264 m).
                      </p>
                      <p>
                        We continue to Huayracmachay for lunch, then hike about 3 hours to our campsite in the Chaullay
                        Valley (2,920 m) — the doorway to the cloud forest and the jungle. Hot coca tea, rest, and
                        dinner at 07:00 pm.
                      </p>
                      <div className="day__meta">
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
                            <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                          </svg>{" "}
                          <b>Meals:</b> Breakfast, Lunch, Dinner
                        </span>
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
                          <b>Accommodation:</b> Camping
                        </span>
                      </div>
                    </div>
                  </details>
                  <details className="day">
                    <summary>
                      <span className="day__num">
                        <span>
                          <small>Day</small>3
                        </span>
                      </span>
                      <strong>Chaullay – Collpapampa – La Playa – Santa Teresa</strong>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </summary>
                    <div className="day__body">
                      <p>
                        Around 06:30 am we start a 6-hour trek to Playa Sahuayaco (2,200 m) past coca, banana, passion
                        fruit and coffee plantations and the town of Collpapampa. We walk through the “Forest Brow”
                        jungle with fruit trees, varied flora and many birds — with luck, the Peruvian national bird,
                        the Cock of the Rock.
                      </p>
                      <p>
                        After lunch around 01:00 pm, we take a bus to the hot springs of Cocalmayo in Santa Teresa, one
                        of the cleanest hot springs in the Cusco area. Dinner at 07:00 pm and camp beside the hot
                        springs.
                      </p>
                      <div className="day__meta">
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
                            <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                          </svg>{" "}
                          <b>Meals:</b> Breakfast, Lunch, Dinner
                        </span>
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
                          <b>Accommodation:</b> Camping
                        </span>
                      </div>
                    </div>
                  </details>
                  <details className="day">
                    <summary>
                      <span className="day__num">
                        <span>
                          <small>Day</small>4
                        </span>
                      </span>
                      <strong>Santa Teresa – Llactapata – Hidroeléctrica – Aguas Calientes</strong>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </summary>
                    <div className="day__body">
                      <p>
                        Freshly brewed coffee and another dip in the thermal baths start the day. A one-hour private
                        transfer takes us to Lucmabamba, where we join the Inca Jungle Trail — confirmed as an original
                        path used to transport supplies to Machu Picchu. At the top of the hill lies the archaeological
                        site of Llactapata, with your first glimpse of Machu Picchu, flanked by snow-covered Salkantay.
                      </p>
                      <p>
                        We descend to the Aobamba River and walk about two hours to Hidroeléctrica for lunch, then three
                        hours along the railway to Aguas Calientes. Your guide escorts you to a comfortable family-room
                        hostel with private bathrooms for dinner and rest.
                      </p>
                      <div className="day__meta">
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
                            <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                          </svg>{" "}
                          <b>Meals:</b> Breakfast, Lunch, Dinner
                        </span>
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
                            <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
                          </svg>{" "}
                          <b>Accommodation:</b> Margarita’s House
                        </span>
                      </div>
                    </div>
                  </details>
                  <details className="day">
                    <summary>
                      <span className="day__num">
                        <span>
                          <small>Day</small>5
                        </span>
                      </span>
                      <strong>Machu Picchu – Ollantaytambo – Cusco</strong>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </summary>
                    <div className="day__body">
                      <p>
                        An early breakfast, then up to the Inca citadel of Machu Picchu. Your guide leads you around the
                        ruins for about 3 hours — the Main Square, the Royal Quarters, the Temple of the Three Windows,
                        the Circular Towers, the Sacred Sun Dial and the Burial Grounds (depending on your entrance
                        time) — followed by free time.
                      </p>
                      <p>
                        Take a bus (or walk about 45 minutes) down to Aguas Calientes for a late lunch. At 7:00 pm take
                        the train to Ollantaytambo and a tourist bus to Cusco. Prefer to be back earlier? Let us know
                        and we can book the 2:30 pm train.
                      </p>
                      <div className="day__meta">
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
                            <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                          </svg>{" "}
                          <b>Meals:</b> Breakfast
                        </span>
                      </div>
                    </div>
                  </details>
                </div>

                <h3 style={{ marginTop: "40px" }}>Optional hikes at Machu Picchu</h3>
                <p>Additional tickets, reserved in advance on request:</p>
                <div className="table-wrap">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Option</th>
                        <th>Details</th>
                        <th>Price p.p.</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Huayna Picchu</strong>
                        </td>
                        <td>The mountain behind Machu Picchu — only 400 tickets per day, book early</td>
                        <td>US$60</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Machu Picchu Mountain</strong>
                        </td>
                        <td>Less crowded alternative climb</td>
                        <td>US$60</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>La Gran Caverna</strong>
                        </td>
                        <td>Ceremonial site in Machu Picchu</td>
                        <td>US$60</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Inti Punku (Sun Gate)</strong>
                        </td>
                        <td>Traditional end of the Inca Trail — 3-hour hike</td>
                        <td>US$60</td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Inca Bridge</strong>
                        </td>
                        <td>1-hour hike with different views of Machu Picchu</td>
                        <td>US$49</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note" style={{ marginTop: "28px" }}>
                  <h4>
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
                      <path d="M12 16v-4M12 8h.01" />
                    </svg>{" "}
                    Please note
                  </h4>
                  <ul>
                    <li>
                      Times are approximate; walking time depends on the group. The guide can change lunch and camping
                      spots depending on the group’s progress.
                    </li>
                    <li>
                      The guide can choose their preferred route — it might not correspond exactly to the described
                      route.
                    </li>
                    <li>
                      We can arrange an extra night in Aguas Calientes if you let us know in advance. Hotel cost depends
                      on your request.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="tour-section" id="included">
                <h2>What’s included</h2>
                <div className="grid grid--2" style={{ gap: "24px" }}>
                  <div className="card">
                    <h3>Included</h3>
                    <ul className="list-check">
                      <li>Pre-departure orientation &amp; 24-hour support from the company owner</li>
                      <li>Hotel pick-up and transfer to Mollepata</li>
                      <li>English-speaking professional, official guide (2 guides for groups of over eight)</li>
                      <li>Personal tents: 2 people in each 4-person tent</li>
                      <li>Chef, cooking equipment and pack animals for tents, food and kitchen</li>
                      <li>Pack animals for personal gear, up to 6 kg per person</li>
                      <li>1 emergency horse for every eight people</li>
                      <li>4 breakfasts, 4 lunches, 4 dinners, daily snack and tea service</li>
                      <li>Vegetarian or special diets at no extra cost</li>
                      <li>Filtered, boiled water and hot water for washing</li>
                      <li>First-aid kit with emergency oxygen</li>
                      <li>Accommodation in Aguas Calientes</li>
                      <li>1-day Machu Picchu entrance ticket</li>
                      <li>Bus Machu Picchu – Aguas Calientes (one way)</li>
                      <li>Train Aguas Calientes – Ollantaytambo (Expedition) and transfer to Cusco</li>
                      <li>Textile snack bag, biodegradable soaps &amp; detergents</li>
                    </ul>
                  </div>
                  <div>
                    <div className="card card--soft">
                      <h3>Not included</h3>
                      <ul className="list-check list-x">
                        <li>Sleeping bag</li>
                        <li>Breakfast on the first day</li>
                        <li>Lunch and dinner on the last day</li>
                        <li>Visit to the hot springs in Aguas Calientes</li>
                        <li>Insurance of any kind</li>
                        <li>Tips — our staff are well paid, so tip only if you wish</li>
                      </ul>
                    </div>
                    <div className="card" style={{ marginTop: "24px" }}>
                      <h3>What to bring</h3>
                      <ul className="list-check" style={{ fontSize: ".95rem" }}>
                        <li>Backpack, sleeping bag, warm layers and rain jacket/poncho</li>
                        <li>Flashlight, camera and spare batteries</li>
                        <li>Sunscreen, hat, sunglasses and insect repellent</li>
                        <li>Swimwear for the hot springs, toiletries, water bottle</li>
                        <li>Personal medical kit</li>
                        <li>Original passport (and student card if applicable)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="tour-section" id="prices">
                <h2>Prices</h2>
                <div className="table-wrap">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Group size</th>
                        <th>Price per person</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Group price (4 people)</td>
                        <td>
                          <strong>US$780</strong>
                        </td>
                      </tr>
                      <tr>
                        <td>3 people</td>
                        <td>
                          <strong>US$830</strong>
                        </td>
                      </tr>
                      <tr>
                        <td>2 people</td>
                        <td>
                          <strong>US$880</strong>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <h3 style={{ marginTop: "36px" }}>How to book</h3>
                <p>
                  Send us the following and a 60% deposit; the balance is due on arrival in Cusco. Pay via Western
                  Union, PayPal, ABN AMRO Bank (Netherlands) or securely online.
                </p>
                <ul className="list-check">
                  <li>Full name as in your passport (with a scanned copy) and passport number</li>
                  <li>Nationality and date of birth</li>
                  <li>Tour departure date</li>
                </ul>
                <p style={{ marginTop: "20px", fontSize: ".92rem", color: "var(--c-muted)" }}>
                  See our <a href="https://www.greenperuadventures.com/terms-conditions/">Terms &amp; Conditions</a>.
                </p>
              </div>

              <div className="tour-section" id="gallery">
                <h2>Gallery</h2>
                <div className="gallery">
                  <a href="/img/2025/05/salkantay-mountain.jpg" data-lightbox="">
                    <img src="/img/2025/05/salkantay-mountain.jpg" alt="Trail to Salkantay mountain" loading="lazy" />
                  </a>{" "}
                  <a href="/img/2025/05/Salkantay-Trek.jpg" data-lightbox="">
                    <img src="/img/2025/05/Salkantay-Trek.jpg" alt="Hikers on the Salkantay Trek" loading="lazy" />
                  </a>{" "}
                  <a href="/img/2017/06/salkantya-trek-5-days.jpg" data-lightbox="">
                    <img src="/img/2017/06/salkantya-trek-5-days.jpg" alt="Salkantay Trek camp" loading="lazy" />
                  </a>{" "}
                  <a href="/img/2025/01/Machu-Picchu-.jpg" data-lightbox="">
                    <img src="/img/2025/01/Machu-Picchu-.jpg" alt="Machu Picchu" loading="lazy" />
                  </a>
                </div>
              </div>

              <div className="tour-section" id="before">
                <h2>Good to know</h2>
                <div className="grid grid--2" style={{ gap: "20px" }}>
                  <div className="highlight">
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
                      <span>
                        With any tour you book, request a free walking tour with one of our multilingual guides.
                      </span>
                    </div>
                  </div>
                  <div className="highlight">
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
                      <strong>Departures</strong>
                      <span>
                        <a href="https://www.greenperuadventures.com/our-availabilities-and-departure-dates/">
                          See availability &amp; departure dates
                        </a>{" "}
                        for treks.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <aside className="booking" aria-label="Enquire about this tour">
              <div className="booking__card">
                <div className="booking__price">
                  <small>From</small> <strong>US$780</strong> <span>per person · group price for 4 people</span>
                </div>
                <div className="booking__body">
                  <ul className="booking__list">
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
                  <Link className="btn btn--block" href="/a/contact?tour=salkantay">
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
                  <a
                    className="btn btn--wa btn--block"
                    href="https://wa.me/51993365936?text=Hello%2C%20I%27m%20interested%20in%20the%20Salkantay%20Trek%205%20Days"
                    target="_blank"
                    rel="noopener"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.4-8.4Z" />
                    </svg>{" "}
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
              <div className="booking__help">
                <img src="/img/2016/05/roland-leonardo.jpg" alt="Roland Leonardo" />
                <div>
                  <small>Talk to an expert</small>
                  <a href="tel:+51993365936">+51 993 365 936</a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">You may also like</span>
              <h2>Related tours</h2>
            </div>
            <Link className="btn btn--outline" href="/a/tours">
              All tours{" "}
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
          <div className="grid grid--3">
            <article className="tour-card">
              <div className="tour-card__media">
                <img src="/img/2025/01/Inca-junge-trail-abi.jpg" alt="Inca Jungle Trail" loading="lazy" />
                <span className="badge">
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
              <div className="tour-card__body">
                <span className="tour-card__cat">Bike &amp; hike</span>
                <h3>
                  <a href="https://www.greenperuadventures.com/tour/inca-jungle-trail-to-machu-picchu-in-4-days-and-3-nights/">
                    Inca Jungle Trail to Machu Picchu
                  </a>
                </h3>
                <div className="tour-card__foot">
                  <div className="price">
                    <small>From</small>
                    <strong>
                      <sup>US$</sup>560
                    </strong>
                  </div>
                  <span className="tour-card__go">
                    Explore tour{" "}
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
            </article>
            <article className="tour-card">
              <div className="tour-card__media">
                <img src="/img/2025/01/lares-valley-trail.jpg" alt="Lares Valley" loading="lazy" />
                <span className="badge">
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
              <div className="tour-card__body">
                <span className="tour-card__cat">Culture trek</span>
                <h3>
                  <a href="https://www.greenperuadventures.com/tour/lares-valley-trek-to-machu-picchu-4-days-3-nights/">
                    Lares Valley Trek to Machu Picchu
                  </a>
                </h3>
                <div className="tour-card__foot">
                  <div className="price">
                    <small>From</small>
                    <strong>
                      <sup>US$</sup>740
                    </strong>
                  </div>
                  <span className="tour-card__go">
                    Explore tour{" "}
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
            </article>
            <article className="tour-card">
              <div className="tour-card__media">
                <img src="/img/2018/10/facebook.2.jpg" alt="Llama Lares Trek" loading="lazy" />
                <span className="badge">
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
              <div className="tour-card__body">
                <span className="tour-card__cat">Culture trek</span>
                <h3>
                  <a href="https://www.greenperuadventures.com/tour/llama-lares-trek-to-machu-picchu-4-days-3-nights/">
                    Llama Lares Trek to Machu Picchu
                  </a>
                </h3>
                <div className="tour-card__foot">
                  <div className="price">
                    <small>From</small>
                    <strong>
                      <sup>US$</sup>760
                    </strong>
                  </div>
                  <span className="tour-card__go">
                    Explore tour{" "}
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
            </article>
          </div>
        </div>
      </section>

      <div className="mobile-book">
        <div className="price">
          <small>From</small>
          <strong>
            <sup>US$</sup>780
          </strong>
        </div>
        <Link className="btn btn--sm" href="/a/contact?tour=salkantay">
          Enquire now
        </Link>
      </div>
      <div className="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">
        <button type="button" aria-label="Close">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
        <img src="" alt="" />
      </div>
    </>
  );
}
