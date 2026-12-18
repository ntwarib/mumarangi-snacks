import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import { Bebas_Neue, Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});

export const metadata: Metadata = {
  title: {
    default: "Mumarangi Snacks",
    template: "%s | Mumarangi Snacks",
  },

  description:
    "Authentic Rwandan snacks and homemade meals freshly prepared in Germany.",

  keywords: [
    "Rwandan food",
    "Rwandan snacks",
    "African food Germany",
    "Sambusa",
    "Chapati",
    "Amandazi",
    "Isombe",
    "Mumarangi",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${bebas.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#061706] text-white">

        <Navbar />

        {children}

        <Footer />

        <Analytics />

      </body>
    </html>
  );
}