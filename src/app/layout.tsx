import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sunnyvale Hotel & Bar | Ikotun-Egbe, Lagos",
  description: "Experience modern comfort and vibrant nightlife at Sunnyvale Hotel. Rooms from ₦7,000 including breakfast. 24/7 Security & Electricity.",
  keywords: ["hotel in ikotun", "lagos bar", "sunnyvale hotel", "budget hotel lagos", "ikotun nightlife"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased bg-black text-white font-sans`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
