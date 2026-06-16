"use client";

import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import { images } from "@/lib/content";
import { PageHero, QuoteSection, SectionIntro } from "@/components/sections";

const contactCards = [
  ["Visit", "48 Timberline Ave, Portland, OR", MapPin],
  ["Call", "+1 800 555 0198", Phone],
  ["Email", "hello@valla-builders.com", Mail],
  ["Hours", "Mon - Sat, 8:00 AM - 6:00 PM", CalendarDays]
];

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-bone">
      <PageHero
        eyebrow="Contact"
        title="A focused contact page for turning interest into booked estimates."
        text="The contact route keeps the lead form visible, repeats trust details and gives buyers a complete final conversion screen."
        image={images.boards}
      />

      <section className="px-5 py-24 lg:px-8">
        <SectionIntro
          eyebrow="Get In Touch"
          title="Multiple contact paths, one clear project goal."
          text="These cards work for a real contractor site and also help a marketplace demo feel finished."
        />
        <div className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
          {contactCards.map(([title, value, Icon]) => (
            <article key={title as string} className="bg-white p-7 shadow-soft">
              <Icon className="text-copper" />
              <h2 className="mt-6 font-display text-2xl font-bold text-charcoal">{title as string}</h2>
              <p className="mt-3 leading-8 text-moss">{value as string}</p>
            </article>
          ))}
        </div>
      </section>

      <QuoteSection />
    </main>
  );
}
