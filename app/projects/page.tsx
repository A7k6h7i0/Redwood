"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { images } from "@/lib/content";
import { fadeUp, PageHero, ProjectsGrid, QuoteSection, SectionIntro } from "@/components/sections";

const categories = ["All", "Decking", "Fencing", "Pergolas", "Repairs", "Outdoor Living"];

export default function ProjectsPage() {
  return (
    <main className="overflow-hidden bg-bone">
      <PageHero
        eyebrow="Projects"
        title="A portfolio page with enough variety to sell the whole theme."
        text="Large project cards, category filters and conversion copy help the buyer imagine a complete contractor website."
        image={images.patio}
      />

      <section className="px-5 py-24 lg:px-8">
        <SectionIntro
          eyebrow="Portfolio"
          title="Project visuals designed for quick marketplace browsing."
          text="The portfolio keeps images dominant and project labels simple, which is exactly what buyers scan first."
        />
        <div className="mx-auto mt-10 flex max-w-7xl flex-wrap justify-center gap-3">
          {categories.map((category, index) => (
            <button key={category} className={`h-11 px-5 text-sm font-extrabold uppercase tracking-[0.14em] ${index === 0 ? "bg-copper text-white" : "bg-white text-charcoal"}`}>
              {category}
            </button>
          ))}
        </div>
        <ProjectsGrid />
      </section>

      <section className="bg-charcoal px-5 py-20 text-white lg:px-8">
        <motion.div className="mx-auto flex max-w-7xl flex-col gap-7 md:flex-row md:items-center md:justify-between" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-copper">Need A Similar Build?</p>
            <h2 className="mt-4 font-display text-4xl font-bold">Turn portfolio interest into quote requests.</h2>
          </div>
          <Link href="/contact" className="inline-flex h-14 items-center justify-center gap-3 bg-copper px-7 text-sm font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-white hover:text-charcoal">
            Request Estimate <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>

      <QuoteSection />
    </main>
  );
}
