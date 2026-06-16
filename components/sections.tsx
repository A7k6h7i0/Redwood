"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, CalendarDays, ClipboardCheck, Mail, MapPin, Star } from "lucide-react";
import { images, processSteps, projects, services, stats } from "@/lib/content";

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export function SectionIntro({
  eyebrow,
  title,
  text,
  align = "center"
}: {
  eyebrow: string;
  title: string;
  text: string;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={fadeUp}
      transition={{ duration: 0.65 }}
    >
      <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.28em] text-copper">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold leading-tight text-charcoal sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-moss md:text-lg">{text}</p>
    </motion.div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  image = images.hero
}: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
}) {
  return (
    <section className="relative min-h-[58vh] bg-charcoal pt-20 text-white">
      <Image src={image} alt="" fill priority className="object-cover opacity-40" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/82 to-charcoal/30" />
      <div className="grain absolute inset-0 opacity-45" />
      <div className="relative mx-auto flex min-h-[calc(58vh-5rem)] max-w-7xl items-center px-5 py-20 lg:px-8">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.75 }}>
          <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.28em] text-copper">{eyebrow}</p>
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.08] sm:text-5xl md:text-7xl">{title}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-9 text-white/76">{text}</p>
        </motion.div>
      </div>
    </section>
  );
}

export function StatsBand() {
  return (
    <section className="relative z-10 -mt-16 px-5 lg:px-8">
      <div className="mx-auto grid max-w-7xl bg-white shadow-soft md:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="border-b border-charcoal/10 p-8 md:border-b-0 md:border-r">
            <p className="font-display text-4xl font-bold text-charcoal">{value}</p>
            <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-moss">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ServicesGrid({ limit }: { limit?: number }) {
  return (
    <div className="mx-auto mt-14 grid max-w-7xl gap-7 lg:grid-cols-4">
      {services.slice(0, limit).map((service, index) => {
        const Icon = service.icon;
        return (
          <motion.article
            key={service.title}
            className="group bg-white shadow-soft"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: index * 0.08 }}
          >
            <div className="relative h-64 overflow-hidden">
              <Image src={service.image} alt={service.title} fill className="object-cover transition duration-700 group-hover:scale-110" sizes="(min-width: 1024px) 25vw, 100vw" />
            </div>
            <div className="p-7">
              <span className="grid h-14 w-14 place-items-center bg-copper text-white">
                <Icon size={27} />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-charcoal">{service.title}</h3>
              <p className="mt-4 leading-8 text-moss">{service.copy}</p>
              <Link href="/services" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.16em] text-copper">
                Explore Service <ArrowRight size={17} />
              </Link>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

export function ProjectsGrid({ limit }: { limit?: number }) {
  return (
    <div className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
      {projects.slice(0, limit).map(([title, category, image], index) => (
        <motion.article
          key={title}
          className="group relative h-[360px] overflow-hidden bg-charcoal"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: index * 0.06 }}
        >
          <Image src={image} alt={title} fill className="object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-60" sizes="(min-width: 1024px) 33vw, 100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-copper">{category}</p>
            <h3 className="mt-3 font-display text-3xl font-bold">{title}</h3>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

export function ProcessSection() {
  return (
    <section id="process" className="bg-white px-5 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionIntro
          align="left"
          eyebrow="Simple Process"
          title="From estimate to final board, every step feels planned."
          text="A serious contractor theme needs to make the buyer feel the business is organized, insured and easy to book."
        />
        <div className="grid gap-5">
          {processSteps.map(([number, title, copy]) => (
            <motion.div
              key={title}
              className="grid gap-5 border border-charcoal/10 p-7 sm:grid-cols-[90px_1fr]"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              variants={fadeUp}
            >
              <span className="font-display text-5xl font-bold text-copper">{number}</span>
              <div>
                <h3 className="font-display text-2xl font-bold text-charcoal">{title}</h3>
                <p className="mt-3 leading-8 text-moss">{copy}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="px-5 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.25fr]">
        <div className="bg-charcoal p-8 text-white md:p-12">
          <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-copper">Testimonials</p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-tight">Homeowners remember clean work and clear communication.</h2>
          <p className="mt-6 leading-8 text-white/70">Use this area to sell reliability, punctuality, warranty confidence and the polished finish that premium buyers care about.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {["The quote was clear, the crew arrived on time and our new deck looks better than the render.", "A beautifully organized demo. It gives our buyers service pages, project proof and lead capture right away."].map((quote, index) => (
            <motion.blockquote key={quote} className="bg-white p-8 shadow-soft" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} transition={{ delay: index * 0.12 }}>
              <div className="flex gap-1 text-copper">
                {Array.from({ length: 5 }).map((_, star) => (
                  <Star key={star} size={17} fill="currentColor" />
                ))}
              </div>
              <p className="mt-7 text-lg leading-9 text-charcoal">"{quote}"</p>
              <p className="mt-7 font-extrabold text-moss">{index === 0 ? "Martha L., Homeowner" : "Theme Buyer Review"}</p>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuoteSection() {
  return (
    <section id="quote" className="bg-charcoal px-5 py-24 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="mb-4 text-sm font-extrabold uppercase tracking-[0.28em] text-copper">
            Request Estimate
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Ready-to-use form section for serious project leads.
          </h2>
          <div className="mt-9 grid gap-4 text-white/78">
            <p className="flex items-center gap-3"><MapPin className="text-copper" /> 48 Timberline Ave, Portland, OR</p>
            <p className="flex items-center gap-3"><Mail className="text-copper" /> hello@valla-builders.com</p>
            <p className="flex items-center gap-3"><CalendarDays className="text-copper" /> Mon - Sat, 8:00 AM - 6:00 PM</p>
          </div>
        </div>
        <form className="grid gap-4 bg-white p-6 text-charcoal shadow-soft md:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            <input className="h-14 border border-charcoal/15 px-4 outline-none focus:border-copper" placeholder="Your name" />
            <input className="h-14 border border-charcoal/15 px-4 outline-none focus:border-copper" placeholder="Phone number" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <select className="h-14 border border-charcoal/15 px-4 outline-none focus:border-copper" defaultValue="">
              <option value="" disabled>Project type</option>
              <option>Deck installation</option>
              <option>Fence installation</option>
              <option>Pergola or gate</option>
            </select>
            <input className="h-14 border border-charcoal/15 px-4 outline-none focus:border-copper" placeholder="ZIP code" />
          </div>
          <textarea className="min-h-36 border border-charcoal/15 p-4 outline-none focus:border-copper" placeholder="Tell us about the space" />
          <button className="inline-flex h-14 items-center justify-center gap-3 bg-copper px-7 text-sm font-extrabold uppercase tracking-[0.15em] text-white transition hover:bg-charcoal">
            Send Request <ClipboardCheck size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}

export function TrustStrip() {
  return (
    <section className="border-y border-charcoal/10 bg-white px-5 py-8 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 text-center text-sm font-extrabold uppercase tracking-[0.18em] text-moss md:grid-cols-4">
        {["Licensed Crews", "Warranty Ready", "Permit Support", "Clean Handover"].map((item) => (
          <p key={item} className="flex items-center justify-center gap-2">
            <BadgeCheck size={18} className="text-copper" /> {item}
          </p>
        ))}
      </div>
    </section>
  );
}
