import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Royal Event Organizer — Event Planning for Weddings & Celebrations",
  description:
    "Full-service wedding planning, temple Muhurtham mandaps, grand receptions, 400-guest feasts, and milestone celebrations in Vellore, Tamil Nadu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#14100E] font-sans font-normal text-[#F5EFE8] selection:bg-[#D94A1E] selection:text-white">
        {children}
      </body>
    </html>
  );
}
