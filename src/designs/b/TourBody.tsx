export default function TourBody() {
  return (
    <>
      <div className="t-section" id="overview">
        <h2>Overview</h2>
        <p>
          A new and amazing trek! Come and hike Salkantay (“the savage one”). Experience Machu Picchu uniquely and in a
          breathtaking way by trekking through diverse landscapes, including valleys, grasslands, snow-covered areas,
          cloud forests, and steamy jungles.
        </p>
        <p>
          The famous Salkantay Trek, recently named one of the best treks in the world by National Geographic Adventure
          Travel Magazine, connects Cusco to Machu Picchu. It runs approximately 60 km (35 miles) through the high
          Andean peaks, cloud forests, and steamy jungle.
        </p>
        <ul className="hl">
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
            <span>
              <b>Salkantay Pass, 4,600 m</b>Views of Salkantay peak (6,264 m)
            </span>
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
              <path d="M7 20c0-3 2-3 2-6s-2-3-2-6M12 20c0-3 2-3 2-6s-2-3-2-6M17 20c0-3 2-3 2-6s-2-3-2-6" />
            </svg>
            <span>
              <b>Humantay Lagoon &amp; hot springs</b>Glacier lagoon and the Cocalmayo springs
            </span>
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
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z" />
              <path d="M2 21c0-3 1.9-5.4 5.2-6.1 2.4-.5 4.8-2 5.8-3.9" />
            </svg>
            <span>
              <b>Cloud forest &amp; jungle</b>Coffee, banana and passion fruit farms
            </span>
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
              <path d="m16.2 7.8-2.1 6.4-6.4 2.1 2.1-6.4 6.4-2.1Z" />
            </svg>
            <span>
              <b>Guided Machu Picchu tour</b>About 3 hours with your guide
            </span>
          </li>
        </ul>
      </div>

      <div className="t-section" id="itinerary">
        <div className="t-head">
          <h2>Day-by-day itinerary</h2>
          <button className="t-btn" type="button" data-toggle-days="">
            Expand all days
          </button>
        </div>
        <div className="days">
          <details className="day" open>
            <summary>
              <span className="day__n">Day 1</span>
              <span className="day__t">Cusco – Mollepata – Soraypampa</span>
              <span className="day__alt">4,200 m</span>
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
            <div className="day__b">
              <p>
                We pick you up from your hotel and depart Cusco between 04:30 and 05:00 am by private bus to Mollepata
                (900 m a.s.l.), with panoramic views of the Apurimac River Valley and the snow-capped Salkantay. At
                08:00 am we have breakfast in Mollepata, then continue to Sayllapata (3,200 m), where our support staff
                load the camping equipment onto horses and mules.
              </p>
              <p>
                Around 10:00 am we begin a 3-hour walk to Soraypampa (3,850 m) for a Peruvian lunch at base camp, then
                hike 3 hours to the beautiful Humantay Lagoon (4,200 m) — formed by glacier melt, with a distinctive
                greenish colour. Around 05:30 pm we arrive at camp, where tents and dinner are waiting.
              </p>
              <p className="day__m">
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
                Breakfast, Lunch, Dinner{" "}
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
                  Camping
                </span>
              </p>
            </div>
          </details>
          <details className="day">
            <summary>
              <span className="day__n">Day 2</span>
              <span className="day__t">Soraypampa – Salkantay Pass – Huayracpunku – Chaullay</span>
              <span className="day__alt">4,600 m</span>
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
            <div className="day__b">
              <p>
                Today takes us from dry landscapes to snowy peaks to tropical areas. After breakfast at 06:00 am we
                start the most challenging part of the trek, passing Salkantay Pampa and following the snowy peaks of
                Umantay. Around 10:00 am we reach the highest point of the trek (4,600 m) with views of the imposing
                Salkantay (6,264 m).
              </p>
              <p>
                We continue to Huayracmachay for lunch, then hike about 3 hours to our campsite in the Chaullay Valley
                (2,920 m) — the doorway to the cloud forest and the jungle. Hot coca tea, rest, and dinner at 07:00 pm.
              </p>
              <p className="day__m">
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
                Breakfast, Lunch, Dinner{" "}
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
                  Camping
                </span>
              </p>
            </div>
          </details>
          <details className="day">
            <summary>
              <span className="day__n">Day 3</span>
              <span className="day__t">Chaullay – Collpapampa – La Playa – Santa Teresa</span>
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
            <div className="day__b">
              <p>
                Around 06:30 am we start a 6-hour trek to Playa Sahuayaco (2,200 m) past coca, banana, passion fruit and
                coffee plantations and the town of Collpapampa. We walk through the “Forest Brow” jungle with fruit
                trees, varied flora and many birds — with luck, the Peruvian national bird, the Cock of the Rock.
              </p>
              <p>
                After lunch around 01:00 pm, we take a bus to the hot springs of Cocalmayo in Santa Teresa, one of the
                cleanest hot springs in the Cusco area. Dinner at 07:00 pm and camp beside the hot springs.
              </p>
              <p className="day__m">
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
                Breakfast, Lunch, Dinner{" "}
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
                  Camping
                </span>
              </p>
            </div>
          </details>
          <details className="day">
            <summary>
              <span className="day__n">Day 4</span>
              <span className="day__t">Santa Teresa – Llactapata – Hidroeléctrica – Aguas Calientes</span>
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
            <div className="day__b">
              <p>
                Freshly brewed coffee and another dip in the thermal baths start the day. A one-hour private transfer
                takes us to Lucmabamba, where we join the Inca Jungle Trail — confirmed as an original path used to
                transport supplies to Machu Picchu. At the top of the hill lies the archaeological site of Llactapata,
                with your first glimpse of Machu Picchu, flanked by snow-covered Salkantay.
              </p>
              <p>
                We descend to the Aobamba River and walk about two hours to Hidroeléctrica for lunch, then three hours
                along the railway to Aguas Calientes. Your guide escorts you to a comfortable family-room hostel with
                private bathrooms for dinner and rest.
              </p>
              <p className="day__m">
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
                Breakfast, Lunch, Dinner{" "}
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
                  Margarita’s House
                </span>
              </p>
            </div>
          </details>
          <details className="day">
            <summary>
              <span className="day__n">Day 5</span>
              <span className="day__t">Machu Picchu – Ollantaytambo – Cusco</span>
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
            <div className="day__b">
              <p>
                An early breakfast, then up to the Inca citadel of Machu Picchu. Your guide leads you around the ruins
                for about 3 hours — the Main Square, the Royal Quarters, the Temple of the Three Windows, the Circular
                Towers, the Sacred Sun Dial and the Burial Grounds (depending on your entrance time) — followed by free
                time.
              </p>
              <p>
                Take a bus (or walk about 45 minutes) down to Aguas Calientes for a late lunch. At 7:00 pm take the
                train to Ollantaytambo and a tourist bus to Cusco. Prefer to be back earlier? Let us know and we can
                book the 2:30 pm train.
              </p>
              <p className="day__m">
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
                Breakfast
              </p>
            </div>
          </details>
        </div>
        <h3>Optional hikes at Machu Picchu</h3>
        <div className="tbl">
          <table>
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
                  <b>Huayna Picchu</b>
                </td>
                <td>The mountain behind Machu Picchu — only 400 tickets per day</td>
                <td>US$60</td>
              </tr>
              <tr>
                <td>
                  <b>Machu Picchu Mountain</b>
                </td>
                <td>Less crowded alternative climb</td>
                <td>US$60</td>
              </tr>
              <tr>
                <td>
                  <b>La Gran Caverna</b>
                </td>
                <td>Ceremonial site in Machu Picchu</td>
                <td>US$60</td>
              </tr>
              <tr>
                <td>
                  <b>Inti Punku (Sun Gate)</b>
                </td>
                <td>Traditional end of the Inca Trail — 3-hour hike</td>
                <td>US$60</td>
              </tr>
              <tr>
                <td>
                  <b>Inca Bridge</b>
                </td>
                <td>1-hour hike with different views of Machu Picchu</td>
                <td>US$49</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="t-note">
          Times are approximate and depend on the group; the guide may adjust lunch and camping spots or the route. An
          extra night in Aguas Calientes can be arranged in advance.
        </p>
      </div>

      <div className="t-section" id="included">
        <h2>What’s included</h2>
        <div className="incl">
          <div>
            <h3>Included</h3>
            <ul className="ck">
              <li>Pre-departure orientation &amp; 24-hour support from the company owner</li>
              <li>Hotel pick-up and transfer to Mollepata</li>
              <li>English-speaking professional, official guide (2 guides for groups over eight)</li>
              <li>Personal tents: 2 people in each 4-person tent</li>
              <li>Chef, cooking equipment and pack animals</li>
              <li>Pack animals for personal gear, up to 6 kg per person</li>
              <li>1 emergency horse for every eight people</li>
              <li>4 breakfasts, 4 lunches, 4 dinners, daily snack and tea</li>
              <li>Vegetarian or special diets at no extra cost</li>
              <li>First-aid kit with emergency oxygen</li>
              <li>Accommodation in Aguas Calientes</li>
              <li>Machu Picchu entrance ticket &amp; bus down (one way)</li>
              <li>Train Aguas Calientes – Ollantaytambo &amp; transfer to Cusco</li>
            </ul>
          </div>
          <div>
            <h3>Not included</h3>
            <ul className="ck ck--x">
              <li>Sleeping bag</li>
              <li>Breakfast on the first day</li>
              <li>Lunch and dinner on the last day</li>
              <li>Hot springs in Aguas Calientes</li>
              <li>Insurance of any kind</li>
              <li>Tips (optional — our staff are well paid)</li>
            </ul>
            <h3 style={{ marginTop: "28px" }}>What to bring</h3>
            <p>
              Backpack, sleeping bag, warm layers, rain jacket or poncho, flashlight, sun protection, insect repellent,
              swimwear for the hot springs, water bottle, personal medical kit and your original passport.
            </p>
          </div>
        </div>
      </div>

      <div className="t-section" id="prices">
        <h2>Prices &amp; booking</h2>
        <div className="tbl">
          <table>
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
                  <b>US$780</b>
                </td>
              </tr>
              <tr>
                <td>3 people</td>
                <td>
                  <b>US$830</b>
                </td>
              </tr>
              <tr>
                <td>2 people</td>
                <td>
                  <b>US$880</b>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          To book, send your full name as in your passport (with a scanned copy), passport number, nationality, date of
          birth and departure date, plus a 60% deposit. The balance is due on arrival in Cusco. Pay via Western Union,
          PayPal, ABN AMRO Bank (Netherlands) or securely online.
        </p>
        <p>With any tour, you can request a free walking tour of Cusco with one of our multilingual guides.</p>
      </div>

      <div className="t-section" id="gallery">
        <h2>Gallery</h2>
        <div className="gal">
          <a href="/img/2025/05/salkantay-mountain.jpg" data-lightbox="">
            <img src="/img/2025/05/salkantay-mountain.jpg" alt="Trail to Salkantay mountain" loading="lazy" />
          </a>{" "}
          <a href="/img/2025/05/Salkantay-Trek.jpg" data-lightbox="">
            <img src="/img/2025/05/Salkantay-Trek.jpg" alt="Humantay Lagoon on the Salkantay Trek" loading="lazy" />
          </a>{" "}
          <a href="/img/2017/06/salkantya-trek-5-days.jpg" data-lightbox="">
            <img src="/img/2017/06/salkantya-trek-5-days.jpg" alt="Salkantay Trek" loading="lazy" />
          </a>{" "}
          <a href="/img/2025/01/Machu-Picchu-.jpg" data-lightbox="">
            <img src="/img/2025/01/Machu-Picchu-.jpg" alt="Machu Picchu" loading="lazy" />
          </a>
        </div>
      </div>
      <div className="lightbox" id="lightbox" role="dialog" aria-label="Image viewer">
        <img src="" alt="" />
      </div>
    </>
  );
}
