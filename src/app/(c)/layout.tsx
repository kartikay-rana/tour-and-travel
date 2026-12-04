import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "@/designs/c/styles.css";
import Header from "@/designs/c/Header";
import Footer from "@/designs/c/Footer";
import Scripts from "@/components/ScriptsShared";
import { SITE } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Green Peru Adventures — Peru Tours & Machu Picchu Treks", template: "%s | Green Peru Adventures" },
  icons: { icon: SITE.logo },
};

export default function DesignCLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Scripts design="c" />
      </body>
    </html>
  );
}
