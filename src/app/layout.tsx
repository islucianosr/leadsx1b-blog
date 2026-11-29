import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_CONFIG } from "../lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.blogDomain),
  title: "Leadsx1B Blog & Insights",
  description: "Bilingual blog with insights on B2B lead generation and sales.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  verification: {
    google: "-4b7hdCI_mrtJIsNZTrLmZ2v11Yq1PoPoRKQPfl6kwg",
  },
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.ico" />
        <link rel="describedby" href="/llms.txt" />
      </head>
      <body>{children}</body>
    </html>
  )
}
