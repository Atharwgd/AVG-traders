"use client";

import { motion } from "framer-motion";
import FadeUp from "@/components/ui/FadeUp";
import RevealText from "@/components/ui/RevealText";

// Links are the clean /reel/<id>/ form — the utm/session tracking parameters
// from the original share links are deliberately stripped.
const reels = [
  {
    title: "45mm+ cargo, jute bag packing & loading",
    blurb:
      "Export-grade onions going into jute bags and onto the container — the packing you'd be buying, start to finish.",
    href: "https://www.instagram.com/reel/DgjsKjLgRMT/",
    gradient: "from-maroon to-soil",
  },
  {
    title: "Onion grading on proper equipment",
    blurb:
      "Sizing and grading run on machinery, not guesswork — which is what keeps a lot consistent across a whole container.",
    href: "https://www.instagram.com/reel/DgeUTrwgo5p/",
    gradient: "from-terracotta to-maroon",
  },
  {
    title: "How the export business actually works",
    blurb:
      "Straight explanation of the trade for buyers and newcomers — no pitch, just how shipments really come together.",
    href: "https://www.instagram.com/reel/Dg62Bn_IgYS/",
    gradient: "from-olive to-soil",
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
              {/* Play panel — no thumbnail, so nothing heavy or breakable loads */}
              <div
                className={`relative aspect-[16/10] bg-gradient-to-br ${reel.gradient} flex items-center justify-center overflow-hidden`}
              >
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,white,transparent_55%)]" />
                <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-cream/95 shadow-lg transition-transform duration-500 group-hover:scale-110">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 ml-0.5 text-soil"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <span className="absolute bottom-3 right-4 font-poppins text-[10px] uppercase tracking-widest text-cream/70">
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
      </div>
    </section>
  );
}
