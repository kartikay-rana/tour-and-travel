import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./home.css";
import { SITE } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-poppins", display: "swap" });

export const metadata: Metadata = {
  title: "Green Peru Adventures — Website Redesign Options",
  description: "Three design directions for the new Green Peru Adventures website.",
  robots: { index: false, follow: false },
  icons: { icon: SITE.logo },
};

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
