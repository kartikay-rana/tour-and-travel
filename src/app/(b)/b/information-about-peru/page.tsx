import Link from "next/link";
import type { Metadata } from "next";
import CtaBand from "@/designs/b/CtaBand";

export const metadata: Metadata = {
  title: "Information About Peru",
  description:
    "Practical information about Peru and Cusco: geography, climate, culture, electricity, visas and the Cusco Tourist Ticket.",
};

export default function Page() {
  return (
    <>
      <section className="phero">
        <img src="/img/2016/05/titicaca-lake-3-days.jpg" alt="" fetchPriority="high" />
        <div className="wrap">
          <div className="crumb">
            <Link href="/b">Home</Link> / Information About Peru
          </div>
          <span className="eyebrow">Travel guide</span>
          <h1>Peru: land of the Incas</h1>
          <p>Useful information to help you prepare for your trip to Peru and Cusco.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap info">
          <aside className="toc">
            <b>On this page</b> <a href="#facts">Quick facts</a>
            <a href="#geography">Geography</a>
            <a href="#climate">Climate</a>
            <a href="#culture">Culture</a>
            <a href="#practical">Electricity &amp; visas</a>
            <a href="#cusco">About Cusco</a>
            <a href="#boleto">Cusco Tourist Ticket</a>
          </aside>
          <div>
            <div className="iblock" id="facts">
              <h2>Quick facts</h2>
              <div className="facts2">
                <div>
                  <small>National name</small>
                  <b>República del Perú</b>
                </div>
                <div>
                  <small>Capital city</small>
                  <b>Lima</b>
                </div>
                <div>
                  <small>Total area</small>
                  <b>1,285,220 km² (496,223 sq mi)</b>
                </div>
                <div>
                  <small>Currency</small>
                  <b>Sol</b>
                </div>
                <div>
                  <small>Languages</small>
                  <b>Spanish, Quechua (both official); Aymara; many Amazonian languages</b>
                </div>
                <div>
                  <small>Highest peak</small>
                  <b>Huascarán, 6,768 m</b>
                </div>
              </div>
            </div>
            <div className="iblock" id="geography">
              <h2>Geography</h2>
              <p>
                Peru borders Ecuador and Colombia to the north, Brazil to the east, Bolivia to the southeast, Chile to
                the south, and the Pacific Ocean to the west. The Andes run parallel to the Pacific, defining three
                regions:
              </p>
              <div className="grid3 grid3--s">
                <div className="box">
                  <h3>Costa</h3>
                  <p>The coast: a narrow plain, largely arid except for valleys created by seasonal rivers.</p>
                </div>
                <div className="box">
                  <h3>Sierra</h3>
                  <p>The highlands: the Andes, including the Altiplano plateau and Huascarán.</p>
                </div>
                <div className="box">
                  <h3>Selva</h3>
                  <p>The jungle: the Amazon rainforest — almost 60% of the country’s area.</p>
                </div>
              </div>
              <p>
                The word “Peru” is derived from “Bir”, the name of a local ruler who lived near the Bay of San Miguel,
                Panama, in the early 16th century. The Spanish Crown gave the name legal status in 1529.
              </p>
            </div>
            <div className="iblock" id="climate">
              <h2>Climate</h2>
              <p>
                The climate varies according to the area. On the coast, winter lasts from June to September. During this
                period, the mountainous regions are often sunny during the day but cold at night.
              </p>
            </div>
            <div className="iblock" id="culture">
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
            <div className="iblock" id="practical">
              <h2>Electricity &amp; visas</h2>
              <div className="grid2">
                <div className="feat2">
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
                    <h3>Electricity</h3>
                    <p>220 volts AC, 60Hz. 110 volts AC is available in most 4- and 5-star hotels.</p>
                  </div>
                </div>
                <div className="feat2">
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
                    <h3>Visas</h3>
                    <p>We recommend you check if you need a visa before visiting Peru.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="iblock" id="cusco">
              <h2>About Cusco</h2>
              <figure className="pic pic--wide">
                <img src="/img/2023/09/cusco-peru.jpg" alt="Cusco" loading="lazy" />
              </figure>
              <p>
                Cusco (Qusqu or Qosqo) is a city in southeastern Peru, near the Urubamba Valley of the Andes, at an
                elevation of around 3,400 m (11,200 ft). It was the historic capital of the Inca Empire, was declared a
                UNESCO World Heritage Site in 1983, and is designated the Historical Capital of Peru by the Peruvian
                Constitution.
              </p>
              <h3>Shopping in Cusco</h3>
              <p>
                You’ll find shopping areas around the Plaza de Armas and Av. El Sol. Most souvenir shops sell silver and
                alpaca wool products — from local markets to more upscale establishments.
              </p>
            </div>
            <div className="iblock" id="boleto">
              <h2>Cusco Tourist Ticket (Boleto Turístico)</h2>
              <p>
                The best way to get entry to almost all sites in the Cusco area and the Sacred Valley. The sites are
                divided into three circuits, each sold separately or together as a General Ticket.
              </p>
              <div className="grid3 grid3--s">
                <div className="box">
                  <h3>Circuit I</h3>
                  <small className="sm">S/70 · valid 1 day</small>
                  <p>Sacsayhuaman · Qenqo · Pucapucara · Tambomachay</p>
                </div>
                <div className="box">
                  <h3>Circuit II</h3>
                  <small className="sm">S/70 · valid 2 days</small>
                  <p>
                    Museums of Contemporary Art, Regional History &amp; Popular Art · Qoriqancha Museum · Pachacutec ·
                    Qosqo Centre of Native Art show · Tipon · Piquillaqta
                  </p>
                </div>
                <div className="box">
                  <h3>Circuit III</h3>
                  <small className="sm">S/70 · valid 2 days</small>
                  <p>Pisaq · Ollantaytambo · Chinchero · Moray</p>
                </div>
              </div>
              <div className="tbl">
                <table>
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
                        <b>S/130</b>
                      </td>
                      <td>10 days</td>
                    </tr>
                    <tr>
                      <td>Student under 26 with ISIC card / children with passport</td>
                      <td>
                        <b>S/70</b>
                      </td>
                      <td>10 days</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="t-note">
                Buy it on Avenida El Sol (next to the iPerú office) or at the entrance of any included site. Not
                included: Koricancha (10 soles) and the Main Cathedral (25 soles). Visiting the Sacred Valley? We
                recommend the general ticket.
              </p>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
