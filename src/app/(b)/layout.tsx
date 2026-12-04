import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "@/designs/b/styles.css";
import Header from "@/designs/b/Header";
import Footer from "@/designs/b/Footer";
import Scripts from "@/components/ScriptsShared";
import { SITE } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Green Peru Adventures — Peru Tours & Machu Picchu Treks", template: "%s | Green Peru Adventures" },
  icons: { icon: SITE.logo },
};

export default function DesignBLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Scripts design="b" />
      </body>
    </html>
  );
}
