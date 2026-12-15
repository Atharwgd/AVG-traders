import type { Metadata } from "next";
import NavBar from "@/components/sections/NavBar";
import Footer from "@/components/sections/Footer";
import Certificates from "@/components/sections/Certificates";
import StructuredData from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: "Verify Our Registrations — APEDA, IEC, GST & FSSAI | AVG Traders",
  description:
    "Verify AVG Traders' export registrations independently: APEDA RCMC, Import Export Code (DGFT), GST, Udyam MSME and FSSAI. Registration numbers with links to the official government portals.",
  alternates: { canonical: "/certificates/" },
  openGraph: {
    title: "Verify AVG Traders' export registrations",
    description:
      "APEDA RCMC, IEC, GST, Udyam and FSSAI — check every registration on the official government portal before you trade.",
    url: "https://avgtraders.com/certificates/",
    type: "website",
  },
};

export default function CertificatesPage() {
  return (
    <main>
      <StructuredData page="certificates" />
      <NavBar solid />
      <Certificates />
      <Footer />
    </main>
  );
}
