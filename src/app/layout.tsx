import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/ui/Preloader";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Chocolate Room - Jabalpur | Premium Café & Bistro",
  description: "Experience the luxury of premium Belgian chocolate, signature hot chocolates, handcrafted coffees, waffles, and ambient interiors at The Chocolate Room, Jabalpur.",
  keywords: ["The Chocolate Room", "Chocolate Room Jabalpur", "Jabalpur Cafe", "Best Cafe in Jabalpur", "Hot Chocolate Jabalpur", "Waffles Jabalpur", "Premium Cafe"],
  authors: [{ name: "The Chocolate Room Jabalpur" }],
  openGraph: {
    title: "The Chocolate Room - Jabalpur | Premium Café & Bistro",
    description: "Indulge in our signature hot chocolates, premium Belgian waffles, and gourmet coffee in a cozy luxury atmosphere.",
    url: "https://thechocolateroomjabalpur.com",
    siteName: "The Chocolate Room Jabalpur",
    images: [
      {
        url: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "The Chocolate Room Jabalpur Hot Chocolate",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Chocolate Room - Jabalpur | Premium Café",
    description: "Indulge in the finest Belgian chocolates, specialty coffee, and artisan waffles in Jabalpur.",
    images: ["https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=1200"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${playfair.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-bg-custom text-text-custom transition-colors duration-300">
        {/* Global UI Interactions */}
        <Preloader />
        <ScrollProgressBar />
        
        {/* Layout Structure */}
        <Navbar />
        <main className="flex-grow pt-[84px] md:pt-[96px]">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
