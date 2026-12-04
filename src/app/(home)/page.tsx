import Link from "next/link";
import { SITE } from "@/lib/site";

const DESIGNS = [
  {
    href: "/a",
    letter: "A",
    name: "Clean & Modern",
    img: "/img/2025/01/machu-picchu-b1.webp",
    text: "A clean international-agency look: white space, brand-green buttons, a sticky header with a Tours mega menu.",
  },
  {
    href: "/b",
    letter: "B",
    name: "Andean Heritage",
    img: "/img/2025/05/salkantay-mountain.jpg",
    text: "Immersive and premium: full-screen photography, deep forest green and Andean textile accents.",
  },
  {
    href: "/c",
    letter: "C",
    name: "Bright & Friendly",
    img: "/img/2025/01/Machu-Picchu-.jpg",
    text: "Light and welcoming: bold brand green, rounded photo collages, tours and booking steps up front.",
  },
];

export default function Chooser() {
  return (
    <main className="chooser">
      <header>
        <img src={SITE.logo} alt="" width={56} height={61} />
        <h1>Green Peru Adventures — new website</h1>
        <p>Three design directions with the same real content. Open each one and click through every page.</p>
      </header>
      <ul>
        {DESIGNS.map((d) => (
          <li key={d.href}>
            <Link href={d.href}>
              <img src={d.img} alt="" />
              <span className="tag">Design {d.letter}</span>
              <strong>{d.name}</strong>
              <span>{d.text}</span>
              <em>View design →</em>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
