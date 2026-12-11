"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Github, Instagram, Linkedin, MapPin } from "lucide-react";
import Image from "next/image";
import { personal } from "@/data/portfolio";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

function ProfilePhoto() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="hidden lg:flex lg:items-center lg:justify-center"
    >
      <div className="relative" style={{ width: 480, height: 580, marginTop: -120 }}>

        {/* Glow utama — animasi CSS murni, tidak ada JS state */}
        <motion.div
          aria-hidden
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute"
          style={{
            inset: 0,
            background:
              "radial-gradient(ellipse 70% 55% at 50% 75%, rgba(59,130,246,0.7) 0%, rgba(99,102,241,0.45) 40%, transparent 70%)",
            filter: "blur(50px)",
            zIndex: 0,
          }}
        />

        {/* Glow sekunder sedikit offset */}
        <motion.div
          aria-hidden
          animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.75, 0.4] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="pointer-events-none absolute"
          style={{
            width: "60%",
            height: "50%",
            bottom: "5%",
            left: "20%",
            background:
              "radial-gradient(circle, rgba(96,165,250,0.6) 0%, transparent 70%)",
            filter: "blur(35px)",
            zIndex: 0,
          }}
        />

        {/* Foto PNG — mask radial menutupi pinggir agar menyatu natural */}
        <div
          className="absolute inset-0 z-10"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 90% at 55% 40%, black 40%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 90% at 55% 40%, black 40%, transparent 80%)",
          }}
        >
          <Image
            src="/images/profile.png"
            alt={`Foto profil ${personal.fullName}`}
            fill
            priority
            className="object-contain object-bottom"
            sizes="380px"
          />
        </div>

        {/* Badge lokasi */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-5 left-0 z-30 flex items-center gap-2 rounded-xl border border-ink-line bg-ink-soft/90 px-4 py-2.5 shadow-xl backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="font-mono text-[11px] text-paper/80">{personal.location}</span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const words = personal.fullName.split(" ");

  return (
    <section
      id="beranda"
      className="relative flex min-h-screen flex-col justify-center"
    >
      {/* Ornamen latar hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 70% 20%, rgba(59,130,246,0.15), transparent 65%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(59,130,246,0.4) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, black 25%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, black 25%, transparent 80%)",
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative mx-auto grid w-full max-w-content grid-cols-1 items-center gap-10 px-6 pb-6 pt-24 md:px-10 lg:grid-cols-[1fr_400px] lg:gap-6 lg:pt-20"
      >
        {/* ── Kolom kiri: teks ── */}
        <div>
          <motion.p
            variants={item}
            className="mb-6 inline-flex items-center gap-3 font-mono text-xs tracking-widest2 text-muted"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            TERSEDIA UNTUK PELUANG KERJA SAMA
          </motion.p>

          <motion.p
            variants={item}
            className="mb-3 font-mono text-sm text-accent md:text-base"
          >
            — Halo, saya
          </motion.p>

          {/* Nama — dua baris, tidak terpotong */}
          <h1
            className="font-display font-semibold tracking-tight"
            style={{ fontSize: "clamp(2.6rem, 7vw, 5.5rem)", lineHeight: 1.25 }}
          >
            {/* Baris 1: Bima Adhasetra */}
            <div className="flex flex-wrap" style={{ gap: "0 1rem" }}>
              {words.slice(0, 2).map((w, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.45 + i * 0.13,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  className="inline-block"
                >
                  {w}
                </motion.span>
              ))}
            </div>
            {/* Baris 2: Yodha Pamungkas */}
            <div className="flex flex-wrap" style={{ gap: "0 1rem" }}>
              {words.slice(2).map((w, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.75 + i * 0.13,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  className="inline-block italic text-accent"
                >
                  {w}
                </motion.span>
              ))}
            </div>
          </h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            {personal.aboutShort}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#proyek"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.03]"
            >
              Lihat Proyek
              <ArrowDown
                size={16}
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </a>
            <a
              href="#kontak"
              className="inline-flex items-center gap-2 rounded-full border border-ink-line px-6 py-3 text-sm text-paper transition-all duration-300 hover:border-accent hover:text-accent"
            >
              Hubungi Saya
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted"
          >
            <span className="inline-flex items-center gap-2 lg:hidden">
              <MapPin size={15} className="text-accent" />
              {personal.location}
            </span>
            <span className="hidden h-px w-10 bg-ink-line sm:block lg:hidden" />
            <div className="flex items-center gap-5">
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted transition-all duration-300 hover:-translate-y-1 hover:text-accent"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted transition-all duration-300 hover:-translate-y-1 hover:text-accent"
              >
                <Github size={18} />
              </a>
              <a
                href={personal.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-muted transition-all duration-300 hover:-translate-y-1 hover:text-accent"
              >
                <Instagram size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* ── Kolom kanan: foto ── */}
        <ProfilePhoto />
      </motion.div>

      {/* Indikator gulir */}
      <motion.a
        href="#tentang"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-accent md:flex"
        aria-label="Gulir ke bagian Tentang"
      >
        <span className="font-mono text-[10px] tracking-widest2">GULIR</span>
        <span className="relative flex h-10 w-6 justify-center rounded-full border border-ink-line">
          <motion.span
            animate={reduce ? undefined : { y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="mt-2 h-1.5 w-1.5 rounded-full bg-accent"
          />
        </span>
      </motion.a>
    </section>
  );
}
