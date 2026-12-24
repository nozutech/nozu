import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Lab } from "@/components/sections/Lab";

const title = "Lab · NozuTech";
const description =
  "Herramientas de código abierto para quien programa, hechas por Jotadev. Static Terminal: terminal para macOS con las pestañas en una lista lateral.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://nozutech.dev/lab/" },
  openGraph: {
    title,
    description,
    url: "https://nozutech.dev/lab/",
    siteName: "NozuTech",
    locale: "es_ES",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "NozuTech" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function LabPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Lab />
      </main>
      <Footer />
    </>
  );
}
