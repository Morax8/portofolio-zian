import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { PROFILE, SITE_URL, SOCIALS } from "@/lib/data";
import "./globals.css";

const bigShoulders = localFont({
  src: "./fonts/big-shoulders-latin-900.woff2",
  variable: "--font-hero-display",
  weight: "900",
  display: "swap",
});

const bricolage = localFont({
  src: "./fonts/bricolage-grotesque-latin.woff2",
  variable: "--font-heading",
  weight: "200 800",
  display: "swap",
});

const hanken = localFont({
  src: "./fonts/hanken-grotesk-latin.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  variable: "--font-mono",
  weight: "400 800",
  display: "swap",
});

const description =
  "Aditya Zianur builds full-stack web apps and applied ML systems. He led R&D at HMIF XVI UMN and taught Basic Web Programming labs at UMN.";

const socialImage = {
  url: "/aditya-zianur-og.png",
  width: 1200,
  height: 630,
  alt: "Aditya Zianur, full-stack engineer and ML researcher",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: {
    default: "Aditya Zianur | Full-Stack Engineer & ML Researcher",
    template: "%s | Aditya Zianur",
  },
  description,
  keywords: [
    "Aditya Zianur",
    "Full-Stack Developer",
    "Next.js",
    "Machine Learning",
    "HMIF UMN",
    "Informatika UMN",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: "Aditya Zianur" }],
  creator: "Aditya Zianur",
  openGraph: {
    url: SITE_URL,
    type: "website",
    images: [socialImage],
    title: "Aditya Zianur | Full-Stack Engineer & ML Researcher",
    description,
    siteName: "Aditya Zianur",
  },
  twitter: {
    card: "summary_large_image",
    images: [socialImage],
    title: "Aditya Zianur | Full-Stack Engineer & ML Researcher",
    description,
  },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aditya Zianur Rahman Setiadi",
  alternateName: PROFILE.name,
  url: SITE_URL,
  image: new URL(PROFILE.photo, SITE_URL).href,
  jobTitle: "Full-Stack Engineer",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Multimedia Nusantara",
  },
  sameAs: SOCIALS.filter(({ icon }) => icon !== "mail").map(({ href }) => href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${bricolage.variable} ${hanken.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-clip bg-obsidian font-sans text-ink-light selection:bg-crimson selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
