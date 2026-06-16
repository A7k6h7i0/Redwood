"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, BadgeCheck, HardHat, ShieldCheck } from "lucide-react";
import { images, stats } from "@/lib/content";
import { fadeUp, PageHero, QuoteSection, SectionIntro } from "@/components/sections";

const values = [
  ["Built Properly", "Every post, joist and fastener is specified for long-term outdoor performance.", HardHat],
  ["Clear Communication", "The customer always knows the schedule, crew plan and next step.", BadgeCheck],
  ["Warranty Mindset", "Details are documented so handover feels professional and complete.", ShieldCheck],
  ["Local Reputation", "Portfolio proof, reviews and service depth make the business easy to trust.", Award]
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-bone">
      <PageHero
        eyebrow="About Valla"
        title="A contractor theme built around trust, craft and confident presentation."
        text="The about page gives buyers a serious company story, team proof and credibility blocks that feel ready for deck and fence businesses."
        image={images.team}
      />

      <section className="px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="mb-4 text-sm font-extrabold uppercase tracking-[0.28em] text-copper">Our Story</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-charcoal sm:text-4xl md:text-5xl">
              Outdoor living work deserves a website that feels as solid as the build.
            </h2>
            <p className="mt-6 leading-8 text-moss">
              Valla is shaped for tradespeople who need more than a pretty landing page. The demo presents services, warranties, portfolio proof and contact paths in a way that lets homeowners decide quickly.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {stats.map(([value, label]) => (
                <div key={label} className="bg-white p-6 shadow-soft">
                  <p className="font-display text-4xl font-bold text-copper">{value}</p>
                  <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-moss">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="relative">
            <Image src={images.workshop} alt="Builder working with timber" width={760} height={820} className="h-[420px] w-full object-cover md:h-[540px] xl:h-[620px]" />
            <div className="absolute bottom-6 right-6 max-w-xs bg-charcoal p-7 text-white">
              <p className="font-display text-3xl font-bold">24 years</p>
              <p className="mt-3 leading-7 text-white/70">of field-tested outdoor construction experience.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 lg:px-8">
        <SectionIntro
          eyebrow="Values"
          title="Credibility blocks that make the company feel established."
          text="These sections are built for buyers who want a theme that already understands contractor sales."
        />
        <div className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
          {values.map(([title, copy, Icon]) => (
            <motion.article key={title as string} className="border border-charcoal/10 p-7" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <Icon className="text-copper" />
              <h3 className="mt-6 font-display text-2xl font-bold text-charcoal">{title as string}</h3>
              <p className="mt-4 leading-8 text-moss">{copy as string}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <QuoteSection />
    </main>
  );
}
