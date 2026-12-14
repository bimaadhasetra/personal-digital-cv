"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  Instagram,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { contact, personal } from "@/data/portfolio";

export default function Contact() {
  const links = [
    { label: "Email", value: personal.email, href: `mailto:${personal.email}`, Icon: Mail },
    { label: "LinkedIn", value: personal.socials.linkedin, href: personal.socials.linkedin, Icon: Linkedin },
    { label: "GitHub", value: personal.socials.github, href: personal.socials.github, Icon: Github },
    { label: "Instagram", value: personal.socials.instagram, href: personal.socials.instagram, Icon: Instagram },
  ];

  return (
    <section id="kontak" className="section-rule py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          index="07"
          eyebrow="KONTAK"
          title={contact.heading}
        />

        <div className="max-w-2xl">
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
      </div>
    </section>
  );
}
