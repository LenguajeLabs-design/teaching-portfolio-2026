import type { Metadata } from "next";
import "./globals.css";

const title = "Federico Orozco — EAL Educator & Multilingual Learning Designer";
const description =
  "Federico Orozco’s experience, action research, and practical systems for multilingual learners, including My Multilingual Family and genre-based pedagogy.";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://lenguajelabs-design.github.io/teaching-portfolio-2026/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: {
    icon: `${siteUrl}fo-signature-favicon.png`,
    shortcut: `${siteUrl}fo-signature-favicon.png`,
  },
  openGraph: {
    title,
    description,
    type: "website",
    url: siteUrl,
    images: [{ url: `${siteUrl}og.png`, width: 1536, height: 864 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${siteUrl}og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
