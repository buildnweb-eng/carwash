import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Mowa Doorstep Car Wash | Professional Car Cleaning at Your Doorstep",
  description:
    "Mowa brings professional car wash services to your doorstep. Premium foam wash, interior cleaning, and detailing. We bring our own water & electricity. Book now!",
  keywords: [
    "doorstep car wash",
    "car cleaning service",
    "foam wash",
    "interior car cleaning",
    "car detailing",
    "Mowa car wash",
    "mobile car wash",
    "car wash at home",
  ],
  openGraph: {
    title: "Mowa Doorstep Car Wash | Professional Car Cleaning at Your Doorstep",
    description:
      "Professional car wash services delivered right to your doorstep. We bring our own water & electricity. Starting at just ₹599.",
    url: "https://www.themowa.com",
    siteName: "Mowa Doorstep Car Wash",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mowa Doorstep Car Wash",
    description:
      "Professional car wash at your doorstep. Starting at ₹599. Book now!",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Mowa Doorstep Car Wash",
  description:
    "Professional doorstep car wash services. We bring our own water and electricity.",
  url: "https://www.themowa.com",
  telephone: "+917032891180",
  priceRange: "₹599 - ₹1799",
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  sameAs: ["https://instagram.com/Mowa.in"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
