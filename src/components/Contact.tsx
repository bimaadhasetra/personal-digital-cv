"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Linkedin,
  Github,
  Instagram,
  Send,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { contact, personal } from "@/data/portfolio";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // [PLACEHOLDER] Hubungkan dengan layanan email (mis. Formspree/Resend)
    setSent(true);
    e.currentTarget.reset();
    setTimeout(() => setSent(false), 4000);
  };

  const links = [
    { label: "LinkedIn", value: personal.socials.linkedin, href: personal.socials.linkedin, Icon: Linkedin },
    { label: "GitHub", value: personal.socials.github, href: personal.socials.github, Icon: Github },
    { label: "Instagram", value: personal.socials.instagram, href: personal.socials.instagram, Icon: Instagram },
  ];

  return (
    <section id="kontak" className="section-rule py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          index="06"
          eyebrow="KONTAK"
          title={contact.heading}
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="max-w-md leading-relaxed text-muted">
                {contact.subheading}
              </p>
            </Reveal>

            <div className="mt-8 space-y-1">
              {links.map(({ label, value, href, Icon }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group flex items-center justify-between border-b border-ink-line py-4 transition-colors hover:border-accent/50"
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      size={16}
                      className="text-muted transition-colors group-hover:text-accent"
                    />
                    <span className="text-sm text-paper/85">
                      {label}
                    </span>
                  </span>
                  <span className="font-mono text-xs text-muted transition-colors group-hover:text-accent">
                    {value.replace(/^https?:\/\/(www\.)?/, "")}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Formulir */}
          <Reveal delay={0.15} className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              className="rounded-2xl border border-ink-line bg-ink-soft/50 p-7 md:p-9"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nama"
                    className="mb-2 block font-mono text-xs text-muted"
                  >
                    {contact.formLabels.name}
                  </label>
                  <input
                    id="nama"
                    name="nama"
                    type="text"
                    required
                    autoComplete="name"
                    className="w-full rounded-lg border border-ink-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
                    placeholder="Nama Anda"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-xs text-muted"
                  >
                    {contact.formLabels.email}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="w-full rounded-lg border border-ink-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
                    placeholder="email@contoh.com"
                  />
                </div>
              </div>
              <div className="mt-6">
                <label
                  htmlFor="pesan"
                  className="mb-2 block font-mono text-xs text-muted"
                >
                  {contact.formLabels.message}
                </label>
                <textarea
                  id="pesan"
                  name="pesan"
                  required
                  rows={5}
                  className="w-full resize-none rounded-lg border border-ink-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
                  placeholder="Tulis pesan Anda di sini..."
                />
              </div>
              <button
                type="submit"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.03]"
              >
                {contact.formLabels.submit}
                <Send size={15} />
              </button>
              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 font-mono text-xs text-accent"
                >
                  Terima kasih! Pesan Anda telah dicatat.
                </motion.p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
