"use client";

import { motion } from "framer-motion";
import { Cpu, Globe2, Layers, Workflow, Plug, Radio } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { aboutFocus, personal } from "@/data/portfolio";

const icons = [Radio, Globe2, Cpu, Plug, Workflow, Layers];

export default function About() {
  return (
    <section id="tentang" className="section-rule py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          index="01"
          eyebrow="TENTANG SAYA"
          title="Menghubungkan Dunia Fisik & Digital"
        />

        <div className="grid gap-14 lg:grid-cols-12">
          {/* Narasi utama */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-lg leading-relaxed text-paper/90">
                {personal.aboutLong.split("\n\n")[0]}
              </p>
              <p className="mt-6 leading-relaxed text-muted">
                {personal.aboutLong.split("\n\n")[1]}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-wrap gap-3">
                <span className="rounded-full border border-ink-line px-4 py-1.5 font-mono text-xs text-muted">
                  D4 Teknik Telekomunikasi
                </span>
                <span className="rounded-full border border-ink-line px-4 py-1.5 font-mono text-xs text-muted">
                  DWDM Engineer Support
                </span>
                <span className="rounded-full border border-ink-line px-4 py-1.5 font-mono text-xs text-muted">
                  IoT & Embedded
                </span>
              </div>
            </Reveal>
          </div>

          {/* Fokus keahlian */}
          <div className="lg:col-span-5">
            <Reveal delay={0.2}>
              <p className="mb-6 font-mono text-xs tracking-widest2 text-muted">
                FOKUS REKAYASA
              </p>
            </Reveal>
            <ul className="divide-y divide-ink-line border-y border-ink-line">
              {aboutFocus.map((focus, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <motion.li
                    key={focus.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.07 }}
                    className="group flex items-center gap-4 py-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink-line text-muted transition-all duration-300 group-hover:border-accent group-hover:text-accent">
                      <Icon size={17} />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-paper">
                        {focus.title}
                      </p>
                      <p className="font-mono text-[11px] text-muted">
                        {focus.desc}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
