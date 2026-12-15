import type { Metadata } from "next";
import NavBar from "@/components/sections/NavBar";
import Footer from "@/components/sections/Footer";
import PrivacyPolicy from "@/components/sections/PrivacyPolicy";
import StructuredData from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: "Privacy Policy | AVG Traders",
  description:
    "How AVG Traders handles the details you send through this website. We collect only what you enter in the enquiry form, use it to answer you, and set no cookies or tracking scripts.",
  alternates: { canonical: "/privacy/" },
  openGraph: {
    title: "Privacy Policy — AVG Traders",
    description:
      "What we collect, what we don't, where it is stored and how to ask us to remove it.",
    url: "https://avgtraders.com/privacy/",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <main>
      <StructuredData page="privacy" />
      <NavBar solid />
      <PrivacyPolicy />
      <Footer />
    </main>
  );
}
