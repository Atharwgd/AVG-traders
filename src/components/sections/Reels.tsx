"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FadeUp from "@/components/ui/FadeUp";
import RevealText from "@/components/ui/RevealText";

const INSTAGRAM_HANDLE = "gade.atul";
const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

// Links are the clean /reel/<id>/ form — the utm/session tracking parameters
// from the original share links are deliberately stripped.
const reels = [
  {
    title: "45mm+ cargo, jute bag packing & loading",
    blurb:
      "Export-grade onions going into jute bags and onto the container — the packing you'd be buying, start to finish.",
    href: "https://www.instagram.com/reel/DgjsKjLgRMT/",
    image: "/reel-packing-loading.webp",
    alt: "Jute bags of export-grade onions stacked and loaded onto a truck at AVG Traders",
  },
  {
    title: "Onion grading on proper equipment",
    blurb:
      "Sizing and grading run on calibrated gauges, not guesswork — which is what keeps a lot consistent across a whole container.",
    href: "https://www.instagram.com/reel/DgeUTrwgo5p/",
    image: "/reel-grading.webp",
    alt: "Onion sizing gauge measuring 25mm to 50mm grades against red onions",
  },
  {
    title: "How the export business actually works",
    blurb:
      "Straight explanation of the trade for buyers and newcomers — no pitch, just how shipments really come together.",
    href: "https://www.instagram.com/reel/Dg62Bn_IgYS/",
    image: "/reel-export-guide.webp",
    alt: "Workers hand-sorting red onions on the grading floor at the AVG Traders facility",
  },
];

export default function Reels() {
  return (
    <section id="reels" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-12 lg:mb-14">
          <FadeUp>
            <p className="font-fraunces text-base sm:text-lg tracking-[0.2em] uppercase text-terracotta mb-6">
              On Camera
            </p>
          </FadeUp>
          <RevealText
            as="h2"
            className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-soil leading-tight"
            delay={0.1}
          >
            Don&apos;t take our word for it — watch the work.
          </RevealText>
          <FadeUp delay={0.25}>
            <p className="mt-5 text-soil/65 font-poppins text-base leading-relaxed">
              Grading, packing and loading, filmed at our own facility. Most buyers never get to
              stand in the warehouse, so here is the next best thing.
            </p>
          </FadeUp>
        </div>

        {/* Reel cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reels.map((reel, i) => (
            <motion.a
              key={reel.href}
              href={reel.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch on Instagram: ${reel.title}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
              className="group flex flex-col rounded-2xl overflow-hidden border border-sand bg-white/40 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 hover:border-terracotta/40"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] overflow-hidden bg-soil">
                <Image
                  src={reel.image}
                  alt={reel.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Darkening so the play control and label stay legible */}
                <div className="absolute inset-0 bg-gradient-to-t from-soil/70 via-soil/10 to-soil/20" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex items-center justify-center w-14 h-14 rounded-full bg-cream/95 shadow-lg transition-transform duration-500 group-hover:scale-110">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 ml-0.5 text-soil"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
                <span className="absolute bottom-3 right-4 font-poppins text-[10px] uppercase tracking-widest text-cream/80">
                  Reel
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-col gap-2.5 p-6 flex-1">
                <h3 className="font-poppins font-bold text-soil text-base leading-snug">
                  {reel.title}
                </h3>
                <p className="font-poppins text-sm text-soil/60 leading-relaxed">{reel.blurb}</p>
                <span className="mt-auto pt-3 inline-flex items-center gap-1.5 font-poppins text-xs font-semibold text-terracotta">
                  Watch on Instagram
                  <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Profile link */}
        <FadeUp delay={0.15}>
          <div className="mt-10 flex justify-center">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 font-poppins text-sm font-semibold text-soil/70 hover:text-terracotta transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
              More from @{INSTAGRAM_HANDLE}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
