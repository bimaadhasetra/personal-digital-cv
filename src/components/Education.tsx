"use client";

import { motion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="pendidikan" className="section-rule py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          index="05"
          eyebrow="PENDIDIKAN"
          title="Dasar Akademik"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {/* Card Politeknik */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="skill-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-ink-line p-7 md:p-8"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
            />
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 text-accent">
                <GraduationCap size={22} />
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold">
                {education.institution}
              </h3>
              <p className="mt-1 text-sm text-muted">{education.faculty}</p>
              <p className="mt-4 leading-relaxed text-paper/85">
                {education.program}
              </p>
            </div>
            <p className="mt-6 inline-block self-start rounded-full border border-ink-line px-4 py-1.5 font-mono text-xs text-accent">
              {education.status}
            </p>
          </motion.div>

          {/* Card SMA */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="skill-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-ink-line p-7 md:p-8"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -left-16 -bottom-16 h-40 w-40 rounded-full bg-accent/10 blur-3xl"
            />
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 text-accent">
                <School size={22} />
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold">
                {education.highSchool.institution}
              </h3>
              <p className="mt-1 text-sm text-muted">
                Jurusan {education.highSchool.major}
              </p>
              <p className="mt-4 font-mono text-xs text-muted">
                {education.highSchool.period}
              </p>
            </div>
            <p className="mt-6 inline-block self-start rounded-full border border-ink-line px-4 py-1.5 font-mono text-xs text-accent">
              {education.highSchool.status}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
