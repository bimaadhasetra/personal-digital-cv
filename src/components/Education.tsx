"use client";

import { motion } from "framer-motion";
import { GraduationCap, BadgeCheck, Award, School } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="pendidikan" className="section-rule py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          index="05"
          eyebrow="PENDIDIKAN & SERTIFIKASI"
          title="Dasar Akademik & Kredensial"
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* ── Kolom kiri: Politeknik + SMA ── */}
          <div className="flex flex-col gap-6 lg:col-span-5">

            {/* Card Politeknik */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="skill-card relative overflow-hidden rounded-2xl border border-ink-line p-7 md:p-8"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
              />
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
              <p className="mt-5 inline-block rounded-full border border-ink-line px-4 py-1.5 font-mono text-xs text-accent">
                {education.status}
              </p>
            </motion.div>

            {/* Card SMA */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="skill-card relative overflow-hidden rounded-2xl border border-ink-line p-7 md:p-8"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -left-16 -bottom-16 h-40 w-40 rounded-full bg-accent/10 blur-3xl"
              />
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 text-accent">
                <School size={22} />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold">
                {education.highSchool.institution}
              </h3>
              <p className="mt-1 text-sm text-muted">
                Jurusan {education.highSchool.major}
              </p>
              <p className="mt-4 font-mono text-xs text-muted">
                {education.highSchool.period}
              </p>
              <p className="mt-4 inline-block rounded-full border border-ink-line px-4 py-1.5 font-mono text-xs text-accent">
                {education.highSchool.status}
              </p>
            </motion.div>
          </div>

          {/* ── Kolom kanan: Sertifikasi ── */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-5 flex items-center gap-2 font-mono text-xs tracking-widest2 text-muted"
            >
              <Award size={14} className="text-accent" />
              SERTIFIKASI TERVERIFIKASI — CISCO NETWORKING ACADEMY
            </motion.p>

            <ul className="divide-y divide-ink-line border-y border-ink-line">
              {education.certifications.map((cert, i) => (
                <motion.li
                  key={cert.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <div>
                    <p className="font-medium text-paper transition-colors group-hover:text-accent">
                      {cert.title}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {cert.issuer}
                      {cert.note ? ` — ${cert.note}` : ""}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] text-accent">
                    <BadgeCheck size={12} />
                    TERVERIFIKASI
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
