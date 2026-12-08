import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Noto_Serif_Tamil,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const notoTamil = Noto_Serif_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Royal Event Organizer — South Indian Weddings & Bespoke Celebrations",
  description:
    "Editorial event design, architectural wedding mandaps, all-inclusive wedding packages starting from ₹3L, and milestone birthday celebrations across Vellore & Tamil Nadu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${notoTamil.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF6F0] text-[#191614] font-sans selection:bg-[#8C312B] selection:text-[#FAF6F0]">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
