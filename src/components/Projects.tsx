"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight, CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { projects, type Project } from "@/data/portfolio";

function ProjectCover({ project }: { project: Project }) {
  return (
    <div
      aria-hidden
      className="relative w-full overflow-hidden rounded-t-2xl border-b border-ink-line bg-ink-soft"
      style={{ aspectRatio: "1 / 1" }}
    >
      {project.image ? (
        /* Tampilkan gambar jika tersedia */
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      ) : (
        /* Fallback: grid pattern biru */
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(26,45,77,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(26,45,77,0.8) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
      )}
      {/* Overlay gradasi bawah agar teks tetap terbaca */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-soft/90 via-ink-soft/30 to-transparent" />
      <div
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl"
        style={{ background: "rgba(59,130,246,0.2)" }}
      />
      <span className="ghost-number absolute right-4 top-3 font-display text-6xl font-bold">
        {project.index}
      </span>
      <div className="relative p-5">
        <p className="font-mono text-[10px] tracking-widest2 text-accent">
          {project.category.toUpperCase()}
        </p>
      </div>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="proyek" className="section-rule py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          index="03"
          eyebrow="PROYEK UNGGULAN"
          title="Projek"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.12 }}
              className="group overflow-hidden rounded-2xl border border-ink-line bg-ink-soft/40 transition-all duration-500 hover:border-accent/40"
            >
              <ProjectCover project={project} />
              <div className="p-6 md:p-7">
                <h3 className="font-display text-xl font-semibold leading-snug md:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-ink-line px-3 py-1 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="rounded-full border border-ink-line px-3 py-1 font-mono text-[11px] text-muted">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setActive(project)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent transition-all duration-300 hover:gap-3"
                >
                  Detail Proyek
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Modal detail proyek */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm md:p-8"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Detail proyek: ${active.title}`}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-ink-line bg-ink-soft"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <ProjectCover project={active} />
                <button
                  onClick={() => setActive(null)}
                  aria-label="Tutup detail proyek"
                  className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-ink-line bg-ink/80 text-paper transition-colors hover:border-accent hover:text-accent"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-6 md:p-9">
                <p className="font-mono text-[10px] tracking-widest2 text-accent">
                  {active.category.toUpperCase()}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-snug md:text-3xl">
                  {active.title}
                </h3>
                <p className="mt-5 leading-relaxed text-paper/85">
                  {active.description}
                </p>

                <h4 className="mt-8 font-mono text-xs tracking-widest2 text-muted">
                  FITUR UTAMA
                </h4>
                <ul className="mt-4 space-y-3">
                  {active.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-accent"
                      />
                      <span className="text-paper/85">{feature}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="mt-8 font-mono text-xs tracking-widest2 text-muted">
                  TEKNOLOGI
                </h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {active.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-ink-line px-3.5 py-1.5 text-[13px] text-paper/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* [PLACEHOLDER] Ganti href dengan tautan proyek asli Anda */}
                <a
                  href="#"
                  className="mt-9 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.03]"
                >
                  Lihat Proyek
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
