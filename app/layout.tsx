import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Night in Korea",
  description: "A visual journey through Korea's nocturnal lights and moods.",
  metadataBase: new URL("https://agentic-19996d28.vercel.app"),
  openGraph: {
    title: "Night in Korea",
    description: "A visual journey through Korea's nocturnal lights and moods.",
    url: "https://agentic-19996d28.vercel.app",
    siteName: "Night in Korea",
    images: [
      {
        url: "https://images.unsplash.com/photo-1514826269767-405f8c549f42?w=1200&q=80&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Seoul at night skyline"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Night in Korea",
    description: "A visual journey through Korea's nocturnal lights and moods.",
    images: [
      "https://images.unsplash.com/photo-1514826269767-405f8c549f42?w=1200&q=80&auto=format&fit=crop"
    ]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gradient-to-b from-[#07080d] to-[#0e0f16] text-zinc-100`}>
        {children}
      </body>
    </html>
  );
}
