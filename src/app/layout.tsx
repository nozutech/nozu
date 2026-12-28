import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NozuTech · Jonathan Neto, freelance técnico",
  description:
    "Webs, automatizaciones y sistemas para negocios. Me escribes qué necesitas y te digo si lo puedo hacer.",
  metadataBase: new URL("https://nozutech.dev"),
  alternates: {
    canonical: "https://nozutech.dev/",
  },
  openGraph: {
    title: "NozuTech · Jonathan Neto, freelance técnico",
    description:
      "Webs, automatizaciones y sistemas para negocios. Me escribes qué necesitas y te digo si lo puedo hacer.",
    url: "https://nozutech.dev/",
    siteName: "NozuTech",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NozuTech, freelance técnico. Jonathan Neto",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NozuTech · Jonathan Neto, freelance técnico",
    description:
      "Webs, automatizaciones y sistemas para negocios. Me escribes qué necesitas y te digo si lo puedo hacer.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://nozutech.dev/#jonathan",
      "name": "Jonathan Neto",
      "url": "https://nozutech.dev/",
      "email": "jotadev@nozutech.dev",
      "jobTitle": "Freelance Técnico",
      "knowsAbout": [
        "Automatizaciones",
        "Desarrollo web",
        "Chatbots",
        "n8n",
        "FastAPI",
        "Python"
      ],
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "ES"
      },
      "sameAs": [
        "https://github.com/nozutech",
        "https://nozutech.github.io/nozu/"
      ]
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://nozutech.dev/#nozu",
      "name": "NozuTech",
      "url": "https://nozutech.dev/",
      "description": "Webs, automatizaciones y sistemas para negocios. Me escribes qué necesitas y te digo si lo puedo hacer.",
      "founder": { "@id": "https://nozutech.dev/#jonathan" },
      "areaServed": "ES",
      "availableLanguage": "es",
      "email": "jotadev@nozutech.dev",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Servicios NozuTech",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Páginas web",
              "description": "Webs que recogen el formulario y lo pasan a los sistemas del negocio. El SEO técnico sale en el primer despliegue."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Automatizaciones",
              "description": "Reservas, correos, avisos e informes conectados entre las herramientas que el negocio ya usa."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Sistemas a medida",
              "description": "Agenda, ficha de clientes, paneles internos y APIs escritos para ese negocio."
            }
          }
        ]
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0d0d0d] text-[#e8e3dc]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
