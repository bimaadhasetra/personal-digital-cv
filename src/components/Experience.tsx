"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Building2, MapPin, ChevronRight, ImageIcon } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="pengalaman" className="section-rule py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          index="04"
          eyebrow="PENGALAMAN"
          title="Jejak Profesional"
        />

        <div className="relative">
          {/* Garis vertikal timeline */}
          <span
            aria-hidden
            className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-ink-line md:left-1/2"
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="relative mb-12 pl-10 md:pl-0"
            >
              {/* Titik timeline */}
              <span
                aria-hidden
                className="absolute left-0 top-2 flex h-4 w-4 items-center justify-center md:left-1/2 md:-translate-x-1/2"
              >
                <span className="absolute h-4 w-4 animate-pulse-slow rounded-full bg-accent/30" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-accent" />
              </span>

              <div className="md:grid md:grid-cols-2 md:gap-12">
                {/* Periode */}
                <div className="md:pr-12 md:text-right">
                  <p className="font-mono text-xs tracking-widest2 text-accent">
                    {exp.period}
                  </p>
                  <p className="mt-2 inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs text-accent">
                    {exp.badge}
                  </p>

                  {/* Kantong foto pengalaman */}
                  <div className="group relative mt-5 aspect-[16/10] w-full max-w-sm overflow-hidden rounded-2xl border border-ink-line bg-ink-soft/40 md:ml-auto">
                    {exp.image ? (
                      <Image
                        src={exp.image}
                        alt={`Dokumentasi ${exp.company}`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 384px"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-ink-line/80 p-4 text-center">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
                          <ImageIcon size={18} />
                        </span>
                        <span className="font-mono text-[11px] text-muted">
                          Kantong Foto · {exp.company}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Konten */}
                <div className="mt-4 md:mt-0 md:pl-12">
                  <div className="flex items-center gap-2 text-muted">
                    <Building2 size={14} />
                    <p className="font-mono text-xs">{exp.company}</p>
                  </div>
                  {exp.parent && (
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {exp.parent}
                    </p>
                  )}
                  <h3 className="mt-3 font-display text-2xl font-semibold">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-sm text-accent/90">
                    {exp.division}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    <MapPin size={12} />
                    {exp.location}
                  </p>

                  <ul className="mt-5 space-y-3 border-l border-ink-line pl-5">
                    {exp.description.map((desc, di) => (
                      <li key={di} className="flex items-start gap-2 text-sm leading-relaxed text-muted">
                        <ChevronRight
                          size={14}
                          className="mt-1 shrink-0 text-accent"
                        />
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
