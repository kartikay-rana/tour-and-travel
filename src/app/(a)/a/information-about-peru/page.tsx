import Link from "next/link";
import type { Metadata } from "next";
import Cta from "@/designs/a/Cta";

export const metadata: Metadata = {
  title: "Information About Peru",
  description:
    "Practical information about Peru and Cusco: geography, climate, culture, electricity, visas and the Cusco Tourist Ticket.",
};

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <img src="/img/2016/05/titicaca-lake-3-days.jpg" alt="" fetchPriority="high" />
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
            <span>Information About Peru</span>
          </nav>
          <span className="eyebrow">Travel guide</span>
          <h1>Peru: land of the Incas</h1>
          <p>Useful information to help you prepare for your trip to Peru and Cusco.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="info-layout">
            <aside className="toc" aria-label="On this page">
              <h4>On this page</h4>
              <ol>
                <li>
                  <a href="#facts">Quick facts</a>
                </li>
                <li>
                  <a href="#geography">Geography</a>
                </li>
                <li>
                  <a href="#climate">Climate</a>
                </li>
                <li>
                  <a href="#culture">Culture</a>
                </li>
                <li>
                  <a href="#practical">Electricity &amp; visas</a>
                </li>
                <li>
                  <a href="#cusco">About Cusco</a>
                </li>
                <li>
                  <a href="#boleto">Cusco Tourist Ticket</a>
                </li>
              </ol>
            </aside>
            <div>
              <div className="info-block" id="facts">
                <h2>Quick facts</h2>
                <div className="facts">
                  <div className="fact">
                    <small>National name</small>
                    <strong>República del Perú</strong>
                  </div>
                  <div className="fact">
                    <small>Capital city</small>
                    <strong>Lima</strong>
                  </div>
                  <div className="fact">
                    <small>Total area</small>
                    <strong>1,285,220 km² (496,223 sq mi)</strong>
                  </div>
                  <div className="fact">
                    <small>Currency</small>
                    <strong>Sol</strong>
                  </div>
                  <div className="fact">
                    <small>Languages</small>
                    <strong>Spanish, Quechua (both official); Aymara; many Amazonian languages</strong>
                  </div>
                  <div className="fact">
                    <small>Highest peak</small>
                    <strong>Huascarán, 6,768 m (22,205 ft)</strong>
                  </div>
                </div>
              </div>
              <div className="info-block prose" id="geography">
                <h2>Geography</h2>
                <p>
                  Peru borders Ecuador and Colombia to the north, Brazil to the east, Bolivia to the southeast, Chile to
                  the south, and the Pacific Ocean to the west. The Andes run parallel to the Pacific, defining three
                  regions:
                </p>
                <div className="circuit-grid">
                  <div className="circuit">
                    <h4>Costa</h4>
                    <small>Coast</small>
                    <p style={{ margin: "0", fontSize: ".92rem" }}>
                      A narrow plain, largely arid except for valleys created by seasonal rivers.
                    </p>
                  </div>
                  <div className="circuit">
                    <h4>Sierra</h4>
                    <small>Highlands</small>
                    <p style={{ margin: "0", fontSize: ".92rem" }}>
                      The Andes, including the Altiplano plateau and Huascarán.
                    </p>
                  </div>
                  <div className="circuit">
                    <h4>Selva</h4>
                    <small>Jungle</small>
                    <p style={{ margin: "0", fontSize: ".92rem" }}>
                      The Amazon rainforest — almost 60% of the country’s area.
                    </p>
                  </div>
                </div>
                <p>
                  The word “Peru” is derived from “Bir”, the name of a local ruler near the Bay of San Miguel, Panama,
                  in the early 16th century. The Spanish Crown gave the name legal status in 1529.
                </p>
              </div>
              <div className="info-block prose" id="climate">
                <h2>Climate</h2>
                <p>
                  The climate varies according to the area. On the coast, winter lasts from June to September. During
                  this period, the mountainous regions are often sunny during the day but cold at night.
                </p>
              </div>
              <div className="info-block prose" id="culture">
                <h2>Culture</h2>
                <p>
                  Peruvian culture is primarily rooted in Amerindian and Spanish traditions, though it has also been
                  influenced by African, Asian and European groups. Artistic traditions date back to the elaborate
                  pottery, textiles, jewellery and sculpture of pre-Inca cultures. The Incas maintained these crafts and
                  achieved notable architectural milestones, including the construction of Machu Picchu.
                </p>
                <p>
                  Baroque dominated colonial art, modified by native traditions — the churches of the era and the
                  paintings of the Cusco School are representative. Since the 1950s, Peruvian art has been eclectic,
                  shaped by both foreign and local trends.
                </p>
              </div>
              <div className="info-block" id="practical">
                <h2>Electricity &amp; visas</h2>
                <div className="grid grid--2" style={{ gap: "16px" }}>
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
                      <path d="M12 16v-4M12 8h.01" />
                    </svg>
                    <div>
                      <strong>Electricity</strong>
                      <span>220 volts AC, 60Hz. 110 volts AC is available in most 4- and 5-star hotels.</span>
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
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                    </svg>
                    <div>
                      <strong>Visas</strong>
                      <span>We recommend you check if you need a visa before visiting Peru.</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="info-block prose" id="cusco">
                <h2>About Cusco</h2>
                <div className="rounded-img" style={{ aspectRatio: "16/8", marginBottom: "24px" }}>
                  <img src="/img/2023/09/cusco-peru.jpg" alt="Cusco" loading="lazy" />
                </div>
                <p>
                  Cusco (Qusqu or Qosqo) is a city in southeastern Peru, near the Urubamba Valley of the Andes, at an
                  elevation of around 3,400 m (11,200 ft). It was the historic capital of the Inca Empire, was declared
                  a UNESCO World Heritage Site in 1983, and is designated the Historical Capital of Peru by the Peruvian
                  Constitution.
                </p>
                <h3>Shopping in Cusco</h3>
                <p>
                  You’ll find shopping areas around the Plaza de Armas and Av. El Sol. Most souvenir shops sell silver
                  and alpaca wool products — from local markets to more upscale establishments.
                </p>
              </div>
              <div className="info-block" id="boleto">
                <h2>Cusco Tourist Ticket (Boleto Turístico)</h2>
                <p>
                  The best way to get entry to almost all sites in the Cusco area and the Sacred Valley. The sites are
                  divided into three circuits, each sold separately or together as a General Ticket.
                </p>
                <div className="circuit-grid">
                  <div className="circuit">
                    <h4>Circuit I</h4>
                    <small>S/70 · valid 1 day</small>
                    <ul>
                      <li>Sacsayhuaman</li>
                      <li>Qenqo</li>
                      <li>Pucapucara</li>
                      <li>Tambomachay</li>
                    </ul>
                  </div>
                  <div className="circuit">
                    <h4>Circuit II</h4>
                    <small>S/70 · valid 2 days</small>
                    <ul>
                      <li>Museums of Contemporary Art, Regional History &amp; Popular Art</li>
                      <li>Qoriqancha Museum</li>
                      <li>Pachacutec</li>
                      <li>Qosqo Centre of Native Art show</li>
                      <li>Tipon · Piquillaqta</li>
                    </ul>
                  </div>
                  <div className="circuit">
                    <h4>Circuit III</h4>
                    <small>S/70 · valid 2 days</small>
                    <ul>
                      <li>Pisaq</li>
                      <li>Ollantaytambo</li>
                      <li>Chinchero</li>
                      <li>Moray</li>
                    </ul>
                  </div>
                </div>
                <div className="table-wrap">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>General ticket</th>
                        <th>Price</th>
                        <th>Validity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Adult</td>
                        <td>
                          <strong>S/130</strong>
                        </td>
                        <td>10 days</td>
                      </tr>
                      <tr>
                        <td>Student under 26 with ISIC card / children with passport</td>
                        <td>
                          <strong>S/70</strong>
                        </td>
                        <td>10 days</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="note" style={{ marginTop: "20px" }}>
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
                    Good to know
                  </h4>
                  <ul>
                    <li>
                      Buy it on Avenida El Sol (next to the iPerú office) or at the entrance of any included site.
                    </li>
                    <li>Not included: Koricancha (10 soles) and the Main Cathedral (25 soles).</li>
                    <li>Visiting the Sacred Valley? We recommend the general ticket.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
