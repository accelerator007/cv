import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "./globals.css";
import { social } from "@/data/content";
const title = "Ali Al-Ajmi | Founder & CEO of Khos — Systems Engineer";
const description =
  "Ali Al-Ajmi develops autonomous drones, AI and connected agricultural systems in Oman. Explore his engineering projects, research and awards.";
export const metadata: Metadata = {
  metadataBase: new URL("https://alialajmi.uk"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    images: [{ url: "/media/share.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/media/share.jpg"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Ali Hussein Ali Al-Ajmi",
              url: "https://alialajmi.uk",
              jobTitle: "Founder & CEO",
              worksFor: { "@type": "Organization", name: "Khos" },
              sameAs: Object.values(social),
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
