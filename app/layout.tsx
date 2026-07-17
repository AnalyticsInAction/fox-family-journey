import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://analyticsinaction.github.io/fox-family-journey";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "The Fox Family Journey",
  description:
    "An evidence-led journey through the Fox family’s movements from Birmingham to Birkenhead, Manila, Legaspi and the Isle of Man.",
  icons: {
    icon: `${siteUrl}/favicon.svg`,
    shortcut: `${siteUrl}/favicon.svg`,
  },
  openGraph: {
    type: "website",
    title: "The Fox Family Journey",
    description: "From iron and the Mersey to Manila and the Pacific.",
    url: siteUrl,
    images: [{ url: `${siteUrl}/og.png`, width: 1536, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Fox Family Journey",
    description: "From iron and the Mersey to Manila and the Pacific.",
    images: [`${siteUrl}/og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
