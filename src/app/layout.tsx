import type { Metadata } from "next";
import "./globals.css";
import { newsreader, inter, plexMono } from "@/lib/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pankajstrategy.com"),
  title: {
    default: "Pankaj Kumar — Design & Experience Leadership",
    template: "%s — Pankaj Kumar",
  },
  description:
    "Pankaj Kumar builds and leads design organisations that turn enterprise complexity into strategic clarity — across financial services, enterprise platforms, and agentic AI.",
  openGraph: {
    title: "Pankaj Kumar — Design & Experience Leadership",
    description:
      "Design leadership, experience strategy, and agentic AI — across UBS, Société Générale, and Coforge.",
    url: "https://www.pankajstrategy.com",
    siteName: "Pankaj Kumar",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pankaj Kumar — Design & Experience Leadership",
    description:
      "Design leadership, experience strategy, and agentic AI — across UBS, Société Générale, and Coforge.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${plexMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
