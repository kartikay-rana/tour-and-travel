import Link from "next/link";
import type { Metadata } from "next";
import CtaBand from "@/designs/b/CtaBand";

export const metadata: Metadata = {
  title: "Who We Are",
  description:
    "Meet Green Peru Adventures: founded in Cusco in 2011 by Roland Leonardo. An official Peruvian company with a local team of tour professionals.",
};

export default function Page() {
  return (
    <>
      <section className="phero">
        <img src="/img/2025/01/F-Lares-indig.jpg" alt="" fetchPriority="high" />
        <div className="wrap">
          <div className="crumb">
            <Link href="/b">Home</Link> / Who We Are
          </div>
          <span className="eyebrow">Who we are</span>
          <h1>A local team sharing our love of adventure</h1>
          <p>
            Founded in Cusco in 2011, Green Peru Adventures creates tours across Peru and Bolivia for travellers from
            all corners of the globe.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Our story</span>
            <h2>From tour leader to tour operator</h2>
            <p>
              Roland Leonardo, the founder of Green Peru Adventures, has travelled extensively worldwide. It was through
              his travels that he developed a love for adventure. He worked throughout South America as a tour leader
              and quickly realised that the best way to experience a country is through adventure itself.
            </p>
            <p>
              Roland wanted to bring this ethos back to his native country, Peru, so he founded Green Peru Adventures in
              2011. From the headquarters in Cusco, he now shares his love of adventure with people from all corners of
              the globe.
            </p>
            <p>
              Roland is fluent in Spanish, Dutch, English and Portuguese. With his English-speaking staff he offers
              tours and all-inclusive packages in Peru and Bolivia — and also books airline, train and bus tickets.
            </p>
          </div>
          <figure className="pic">
            <img src="/img/2025/01/lares.jpg" alt="Trekkers in the Lares Valley" loading="lazy" />
          </figure>
        </div>
      </section>

      <section className="sec band">
        <div className="wrap">
          <div className="head head--c">
            <div>
              <span className="eyebrow">What “green” means to us</span>
              <h2>Integrity, respect and a different angle</h2>
            </div>
          </div>
          <div className="grid2">
            <div className="box">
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
              <h3>Green means integrity</h3>
              <p>
                A way of inspiring others to discover the world from a different angle whilst caring for the planet
                respectfully and sustainably.
              </p>
            </div>
            <div className="box">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />
              </svg>
              <h3>Green means making a difference</h3>
              <p>Making a difference while travelling around Peru — and having a unique experience along the way.</p>
            </div>
          </div>
          <p className="pquote">
            «When you realise the value of all life, you dwell less on what is past and concentrate more on the
            preservation of the future.» <span>— Dian Fossey</span>
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head">
            <div>
              <span className="eyebrow">Our team</span>
              <h2>The people behind your trip</h2>
              <p className="lead">Native Cusqueños and tourism professionals who take care of the small details.</p>
            </div>
          </div>
          <div className="grid4">
            <div className="mbr">
              <div className="mbr__p">
                <img src="/img/2016/05/roland-leonardo.jpg" alt="Roland Leonardo" loading="lazy" />
              </div>
              <h3>Roland Leonardo Gamboa</h3>
              <small>Founder &amp; General Manager</small>
              <p>
                Former tour leader across South America. Founded Green Peru Adventures in 2011. Speaks Spanish, Dutch,
                English and Portuguese.
              </p>
            </div>
            <div className="mbr">
              <div className="mbr__p mbr__p--i">MS</div>
              <h3>Milagros Sumalave Gonzales</h3>
              <small>Commercial Manager &amp; Operations Director</small>
              <p>
                Tourism graduate of the Universidad Andina de Cusco. With the agency since 2015, she manages the
                logistics of every tour.
              </p>
            </div>
            <div className="mbr">
              <div className="mbr__p">
                <img src="/img/2026/07/Maribel-650x1024.jpeg" alt="Maribel Ramos Soto" loading="lazy" />
              </div>
              <h3>Maribel Ramos Soto</h3>
              <small>Administrative &amp; Accounting Director</small>
              <p>
                Professional accountant in Cusco, heading our administrative office since 2014 and ensuring accounting
                and tax compliance.
              </p>
            </div>
            <div className="mbr">
              <div className="mbr__p">
                <img src="/img/2026/07/Alex-herway.jpeg" alt="Alex Herhuay Porcel" loading="lazy" />
              </div>
              <h3>Alex Augusto Herhuay Porcel</h3>
              <small>Professional Tour Guide</small>
              <p>
                Born in Calca in the Sacred Valley. 18 years in traditional and adventure tourism — he has completed the
                Inca Trail over 500 times.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec band">
        <div className="wrap split split--top">
          <div>
            <span className="eyebrow">Company information</span>
            <h2>An official Peruvian company</h2>
            <p>
              Green Peru Adventures is obligated to follow Peruvian law and bases its general conditions on said law.
            </p>
            <div className="facts2">
              <div>
                <small>Company</small>
                <b>Green Peru Adventures E.I.R.L.</b>
              </div>
              <div>
                <small>Registration / RUC</small>
                <b>20564395529</b>
              </div>
              <div>
                <small>General Manager</small>
                <b>Roland Leonardo Gamboa</b>
              </div>
              <div>
                <small>Address</small>
                <b>APV Villa Paccarectambo D-24, Huancaro, Santiago, Cusco</b>
              </div>
            </div>
            <div className="docs">
              <a href="/img/2025/01/licencia-gpa.jpg" data-lightbox="">
                <img src="/img/2025/01/licencia-gpa.jpg" alt="Operating licence" loading="lazy" />
              </a>
              <a href="/img/2025/01/dircetur-gpa.jpg" data-lightbox="">
                <img src="/img/2025/01/dircetur-gpa.jpg" alt="DIRCETUR registration" loading="lazy" />
              </a>
            </div>
          </div>
          <blockquote className="qbox">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M9.6 6C6.1 7.3 4 10.2 4 13.9V18h6v-6H7c0-2.3 1.3-4 3.4-4.7L9.6 6Zm10 0C16.1 7.3 14 10.2 14 13.9V18h6v-6h-3c0-2.3 1.3-4 3.4-4.7L19.6 6Z" />
            </svg>
            <h3>Testimonial for Roland Leonardo</h3>
            <p>
              “When I returned to Colombia, I left my motorcycle in Cusco with a person I hardly knew… for 45 days, he
              looked after my bike and gear for me. When I returned… everything was just as I left it. I owe Leo a lot,
              and he refused to allow me to pay him anything for his time. Thanks Leo. You are an honest and trustworthy
              friend and I am fortunate to have met you.”
            </p>
            <cite>Tim Dzaman — terranovaexpedition.ca</cite>
          </blockquote>
        </div>
      </section>
      <CtaBand />
      <div className="lightbox" id="lightbox" role="dialog" aria-label="Image viewer">
        <img src="" alt="" />
      </div>
    </>
  );
}
