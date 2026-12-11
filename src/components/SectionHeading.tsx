"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  index?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  index,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={`relative mb-14 ${align === "center" ? "text-center" : ""}`}>
      {index && (
        <span
          aria-hidden
          className={`ghost-number font-display pointer-events-none absolute -top-10 select-none text-[6rem] font-bold leading-none md:-top-16 md:text-[10rem] ${
            align === "center" ? "left-1/2 -translate-x-1/2" : "-left-2 md:-left-8"
          }`}
        >
          {index}
        </span>
      )}
      <motion.p
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative font-mono text-xs tracking-widest2 text-accent"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="relative mt-3 font-display text-3xl font-semibold leading-tight md:text-5xl"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={`mt-6 h-px w-24 bg-accent origin-left ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}
