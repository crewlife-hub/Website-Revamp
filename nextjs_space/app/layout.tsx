import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const dynamic = "force-dynamic";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || "http://localhost:3000"),
  title: {
    default: "Crew Life at Sea - Cruise Ship Jobs & Recruitment",
    template: "%s | Crew Life at Sea",
  },
  description:
    "Your official gateway to life-changing careers at sea. Official hiring partner for Royal Caribbean, Costa Cruises, and Mein Schiff. 100% free recruitment services.",
  keywords: [
    "cruise ship jobs",
    "cruise ship recruitment",
    "work on cruise ships",
    "cruise jobs South Africa",
    "Royal Caribbean jobs",
    "Costa Cruises careers",
    "maritime employment",
  ],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "/",
    siteName: "Crew Life at Sea",
    title: "Crew Life at Sea - Cruise Ship Jobs & Recruitment",
    description:
      "Your official gateway to life-changing careers at sea. Join the world's leading cruise lines with 100% free recruitment services.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Crew Life at Sea",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crew Life at Sea - Cruise Ship Jobs",
    description: "Your official gateway to life-changing careers at sea.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js" />
        <style
          dangerouslySetInnerHTML={{
            __html: `[data-hydration-error] { display: none !important; }`,
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Providers>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
