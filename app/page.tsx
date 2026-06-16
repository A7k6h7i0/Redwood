"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Play, Ruler, ShieldCheck, Star } from "lucide-react";
import { featureCards, images, materialOptions, packages } from "@/lib/content";
import {
  fadeUp,
  ProcessSection,
  ProjectsGrid,
  QuoteSection,
  SectionIntro,
  ServicesGrid,
  StatsBand,
  TestimonialsSection,
  TrustStrip
} from "@/components/sections";

export default function Home() {
  return (
    <main className="overflow-hidden bg-bone">
      <section className="relative min-h-[92vh] bg-charcoal pt-20 text-white">
        <Image
          src={images.hero}
          alt="Modern cedar deck with outdoor seating"
          fill
          priority
          className="object-cover opacity-45"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/78 to-charcoal/25" />
        <div className="grain absolute inset-0 opacity-50" />
        <div className="relative mx-auto grid min-h-[calc(92vh-5rem)] max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}>
            <p className="mb-5 inline-flex items-center gap-3 border-l-4 border-copper bg-white/10 px-5 py-3 text-xs font-extrabold uppercase tracking-[0.28em] backdrop-blur">
              <ShieldCheck size={18} /> Licensed Outdoor Builders
            </p>
            <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.08] sm:text-5xl md:text-7xl">
              Build the deck and fence your home deserves.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-9 text-white/78">
              A premium contractor theme concept with conversion-focused pages, polished motion and practical layouts for deck, fence and outdoor living companies.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact" className="inline-flex h-14 items-center justify-center gap-3 bg-copper px-7 text-sm font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-white hover:text-charcoal">
                Start a Project <ArrowRight size={18} />
              </Link>
              <Link href="/projects" className="inline-flex h-14 items-center justify-center gap-3 border border-white/35 px-7 text-sm font-extrabold uppercase tracking-[0.15em] text-white transition hover:border-copper hover:bg-copper">
                <Play size={18} /> View Work
              </Link>
            </div>
          </motion.div>
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <div className="ml-auto max-w-md bg-white p-5 text-charcoal shadow-soft">
              <Image
                src={images.team}
                alt="Construction team planning deck installation"
                width={620}
                height={760}
                className="h-[420px] w-full object-cover xl:h-[520px]"
              />
              <div className="flex items-center justify-between bg-charcoal px-6 py-5 text-white">
                <div>
                  <p className="text-3xl font-black">4.9</p>
                  <p className="text-sm text-white/65">Average rating</p>
                </div>
                <div className="flex gap-1 text-copper">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={18} fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <StatsBand />
      <TrustStrip />

      <section className="px-5 py-24 lg:px-8">
        <SectionIntro
          eyebrow="What We Build"
          title="Everything a premium outdoor contractor site needs to sell trust fast."
          text="Large imagery, direct service paths and confident detail blocks give visitors the feeling that this business is organized before they ever call."
        />
        <ServicesGrid />
      </section>

      <section className="bg-charcoal px-5 py-24 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={fadeUp}>
            <p className="mb-4 text-sm font-extrabold uppercase tracking-[0.28em] text-copper">
              Why It Converts
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              Clear craftsmanship story, visible proof and frictionless lead capture.
            </h2>
            <p className="mt-6 text-lg leading-9 text-white/70">
              This layout is tuned for theme buyers who need a demo that feels complete: residential credibility, service variety, portfolio depth and calls to action repeated at natural decision points.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {featureCards.map(([title, copy, Icon]) => (
                <div key={title as string} className="bg-white/8 p-5">
                  <Icon className="text-copper" />
                  <p className="mt-4 font-display text-xl font-bold">{title as string}</p>
                  <p className="mt-2 text-sm leading-7 text-white/65">{copy as string}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="relative">
            <Image src={images.fence} alt="Freshly installed privacy fence" width={820} height={620} className="masked-image h-[360px] w-full object-cover md:h-[460px] xl:h-[560px]" />
            <div className="absolute bottom-8 left-0 max-w-xs bg-copper p-7 text-white shadow-soft">
              <Ruler size={34} />
              <p className="mt-5 font-display text-2xl font-bold">Measured visuals for real contractor trust.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 lg:px-8">
        <SectionIntro
          eyebrow="Material Options"
          title="A polished product section for buyers comparing finish systems."
          text="Theme demos convert better when service pages feel stocked with real contractor content, not placeholder blocks."
        />
        <div className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
          {materialOptions.map(([title, copy]) => (
            <motion.article key={title} className="border border-charcoal/10 bg-white p-7" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <BadgeCheck className="text-copper" />
              <h3 className="mt-6 font-display text-2xl font-bold text-charcoal">{title}</h3>
              <p className="mt-4 leading-8 text-moss">{copy}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-24 lg:px-8">
        <SectionIntro
          eyebrow="Pricing Guide"
          title="Package cards help visitors self-qualify before they enquire."
          text="This section is designed for contractor themes that need to feel practical, transparent and sales-ready."
        />
        <div className="mx-auto mt-14 grid max-w-7xl gap-6 md:grid-cols-3">
          {packages.map(([name, price, copy], index) => (
            <motion.article key={name} className={`p-8 shadow-soft ${index === 1 ? "bg-charcoal text-white" : "bg-bone text-charcoal"}`} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-copper">{name}</p>
              <p className="mt-5 font-display text-4xl font-bold sm:text-5xl">{price}</p>
              <p className={`mt-5 leading-8 ${index === 1 ? "text-white/70" : "text-moss"}`}>{copy}</p>
              <Link href="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.16em] text-copper">
                Request Details <ArrowRight size={17} />
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="px-5 py-24 lg:px-8">
        <SectionIntro
          eyebrow="Selected Work"
          title="A portfolio grid made for scanning, saving and buying."
          text="ThemeForest visitors need to see enough variety quickly. These project cards keep the photography large and the categories obvious."
        />
        <ProjectsGrid limit={6} />
      </section>

      <ProcessSection />
      <TestimonialsSection />

      <section className="px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionIntro
            align="left"
            eyebrow="FAQ"
            title="Extra buying confidence for theme visitors and homeowners."
            text="FAQ blocks are simple, but they remove hesitation and make a template feel ready for real-world use."
          />
          <div className="grid gap-4">
            {[
              ["Can this theme support multiple service pages?", "Yes. The structure now includes separate service, project, about and contact routes."],
              ["Are the images reliable?", "The demo uses working remote image URLs configured for Next Image."],
              ["Is it responsive?", "Sections use responsive grids, stable image sizes and mobile-friendly spacing."]
            ].map(([q, a]) => (
              <div key={q} className="bg-white p-7 shadow-soft">
                <h3 className="font-display text-xl font-bold text-charcoal">{q}</h3>
                <p className="mt-3 leading-8 text-moss">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection />
    </main>
  );
}
