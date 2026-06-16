"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { images, services } from "@/lib/content";
import { fadeUp, PageHero, ProcessSection, QuoteSection, SectionIntro, ServicesGrid } from "@/components/sections";

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-bone">
      <PageHero
        eyebrow="Services"
        title="Decks, fences, pergolas and repair services presented with real depth."
        text="This page gives every service enough explanation to feel sellable, then moves visitors toward a quote request."
        image={images.fence}
      />

      <section className="px-5 py-24 lg:px-8">
        <SectionIntro
          eyebrow="All Services"
          title="A complete service grid for serious outdoor builders."
          text="Each card can become a detail page later, but the demo already feels complete for marketplace buyers."
        />
        <ServicesGrid />
      </section>

      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                className="grid gap-8 border border-charcoal/10 bg-bone p-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-8"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <div className={`relative h-80 overflow-hidden ${index % 2 ? "lg:order-2" : ""}`}>
                  <Image src={service.image} alt={service.title} fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
                </div>
                <div>
                  <span className="grid h-16 w-16 place-items-center bg-copper text-white">
                    <Icon size={30} />
                  </span>
                  <h2 className="mt-6 font-display text-3xl font-bold text-charcoal">{service.title}</h2>
                  <p className="mt-4 leading-8 text-moss">{service.copy}</p>
                  <div className="mt-7 grid gap-3 sm:grid-cols-3">
                    {service.details.map((item) => (
                      <p key={item} className="flex gap-2 text-sm font-bold text-charcoal">
                        <CheckCircle2 size={18} className="shrink-0 text-copper" /> {item}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <ProcessSection />
      <QuoteSection />
    </main>
  );
}
