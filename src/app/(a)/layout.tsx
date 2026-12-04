import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "@/designs/a/styles.css";
import Header from "@/designs/a/Header";
import Footer from "@/designs/a/Footer";
import Scripts from "@/components/ScriptsA";
import { SITE } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Peru Tours & Machu Picchu Treks | Green Peru Adventures, Cusco",
    template: "%s | Green Peru Adventures",
  },
  icons: { icon: SITE.logo },
};

export default function DesignALayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  );
}
