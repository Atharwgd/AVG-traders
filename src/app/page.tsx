import NavBar from "@/components/sections/NavBar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import TrackRecord from "@/components/sections/TrackRecord";
import Products from "@/components/sections/Products";
import Process from "@/components/sections/Process";
import Gallery from "@/components/sections/Gallery";
import Reels from "@/components/sections/Reels";
import WhatsNext from "@/components/sections/WhatsNext";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import StructuredData from "@/components/seo/StructuredData";

export default function Home() {
  return (
    <main>
      <StructuredData page="home" />
      <NavBar />
      <Hero />
      <About />
      <TrackRecord />
      <Products />
      <Process />
      <Gallery />
      <Reels />
      <WhatsNext />
      <Contact />
      <Footer />
    </main>
  );
}
