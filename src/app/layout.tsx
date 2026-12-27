import type { Metadata } from "next";
import { Bodoni_Moda, Jost, Noto_Serif_Tamil } from "next/font/google";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const notoTamil = Noto_Serif_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://royaleventorg-v3.vercel.app"),
  title: "Royal Event Organizer — South Indian Weddings & Corporate Celebrations",
  description:
    "Editorial event design, architectural wedding mandaps, all-inclusive wedding packages starting from ₹2.99L for up to 700 guests, corporate events, and milestone birthdays across Vellore & Tamil Nadu.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Royal Event Organizer",
    title:
      "Royal Event Organizer — South Indian Weddings & Corporate Celebrations",
    description:
      "Architectural Muhurtham mandaps, grand reception stages, 700-guest feast hospitality (500 Reception + 200 Muhurtham), and corporate events across Vellore & Tamil Nadu starting from ₹2.99L.",
    images: [
      {
        url: "/images/hero/entrance-corridor-01.webp",
        width: 1079,
        height: 1080,
        alt: "Royal Event Organizer fairy-lit wedding corridor in Vellore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Royal Event Organizer — South Indian Weddings & Corporate Celebrations",
    description:
      "Single-team wedding and corporate event execution across Vellore & Tamil Nadu starting from ₹2.99L.",
    images: ["/images/hero/entrance-corridor-01.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${jost.variable} ${notoTamil.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-silk text-ink-primary font-sans font-light selection:bg-kumkum selection:text-silk">
        {children}
      </body>
    </html>
  );
}
