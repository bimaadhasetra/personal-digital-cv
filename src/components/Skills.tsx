"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups } from "@/data/portfolio";

export default function Skills() {
  const marqueeItems = skillGroups.flatMap((g) => g.items);

  return (
    <section id="keahlian" className="section-rule py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          index="02"
          eyebrow="KEAHLIAN TEKNIS & NON TEKNIS"
          title="Perangkat, Protokol, & Platform"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              className="skill-card group rounded-2xl border border-ink-line p-7 transition-colors duration-500 hover:border-accent/40 md:p-9"
            >
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-semibold md:text-2xl">
                  {group.title}
                </h3>
                <span className="shrink-0 font-mono text-[10px] tracking-widest2 text-accent">
                  {group.hint.toUpperCase()}
                </span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill, si) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: si * 0.05 }}
                    className="cursor-default rounded-full border border-ink-line px-3.5 py-1.5 text-[13px] text-paper/80 transition-all duration-300 hover:border-accent hover:bg-accent/10 hover:text-accent"
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pita marquee keahlian */}
      <div className="mt-16 overflow-hidden border-y border-ink-line py-4">
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-8 font-mono text-xs tracking-wider text-muted"
            >
              {item}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
