import type { Metadata } from "next";
import "@/styles/style.css";
import "@/styles/extras.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Sashvin Physio | Physiotherapy, Osteopathy & Chiropractic Care in Tiruchirappalli",
  description:
    "Assessment-led physiotherapy, osteopathy, chiropractic care, and sports rehabilitation at Sashvin Physio, SIT – Tiruchirappalli.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
