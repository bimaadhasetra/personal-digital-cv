"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { education } from "@/data/portfolio";

const badgeLabels: Record<string, [string, string?]> = {
  "CCNA: Introduction to Networks": [
    "CCNA: Introduction",
    "to Networks",
  ],
  "CCNA: Enterprise Networking, Security, and Automation": [
    "CCNA: Enterprise",
    "Networking, Security, and Automation",
  ],
  "CCNA: Switching, Routing, and Wireless Essentials": [
    "CCNA: Switching, Routing,",
    "and Wireless Essentials",
  ],
  "Linux Unhatched": ["Linux Unhatched"],
};

const ciscoBars = [
  { x: 0, y: 11, h: 8 },
  { x: 6, y: 7, h: 14 },
  { x: 12, y: 2, h: 22 },
  { x: 18, y: 7, h: 14 },
  { x: 24, y: 11, h: 8 },
  { x: 30, y: 7, h: 14 },
  { x: 36, y: 2, h: 22 },
  { x: 42, y: 7, h: 14 },
  { x: 48, y: 11, h: 8 },
];

function NetAcadBadge({ title }: { title: string }) {
  const clipId = useId();
  const [line1, line2] = badgeLabels[title] ?? [title];

  return (
    <svg
      viewBox="0 0 240 286"
      role="img"
      aria-label={`Lencana resmi Cisco Networking Academy: ${title}`}
      className="h-auto w-40 drop-shadow-lg transition-transform duration-500 group-hover:scale-[1.03] sm:w-44"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="12" y="64" width="216" height="210" rx="16" />
        </clipPath>
      </defs>

      {/* Bingkai luar cyan khas Cisco Networking Academy */}
      <rect width="240" height="286" rx="22" fill="#00BCEB" />

      {/* Header: Logo Cisco + Networking Academy */}
      <g transform="translate(22, 13)">
        {ciscoBars.map((bar, idx) => (
          <rect
            key={idx}
            x={bar.x}
            y={bar.y}
            width="3.2"
            height={bar.h}
            rx="1.6"
            fill="#FFFFFF"
          />
        ))}
        <text
          x="25.5"
          y="39"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11.5"
          fontWeight="800"
          letterSpacing="1.6"
          style={{ fontFamily: "var(--font-body), sans-serif" }}
        >
          CISCO
        </text>
      </g>

      <text
        x="96"
        y="32"
        fill="#05243D"
        fontSize="16.5"
        fontWeight="500"
        style={{ fontFamily: "var(--font-body), sans-serif" }}
      >
        Networking
      </text>
      <text
        x="96"
        y="50"
        fill="#05243D"
        fontSize="16.5"
        fontWeight="500"
        style={{ fontFamily: "var(--font-body), sans-serif" }}
      >
        Academy
      </text>

      {/* Isi kartu dalam dengan gelombang biru & status Verified */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="12" y="64" width="216" height="210" fill="#041E42" />

        {/* Gelombang biru muda & cyan */}
        <path
          d="M 12 126 C 72 132, 128 74, 228 66 L 228 274 L 12 274 Z"
          fill="#6FD3F7"
        />
        <path
          d="M 12 168 C 80 156, 146 112, 228 104 L 228 274 L 12 274 Z"
          fill="#15B4EB"
        />
        <path
          d="M 12 204 C 86 190, 152 150, 228 136 L 228 274 L 12 274 Z"
          fill="#0089CF"
        />
        <path
          d="M 12 228 C 94 214, 158 182, 228 172 L 228 274 L 12 274 Z"
          fill="#0066A4"
        />

        {/* Area putih lengkung di bawah untuk judul sertifikat */}
        <path
          d="M 12 240 C 78 208, 168 192, 228 214 L 228 274 L 12 274 Z"
          fill="#FFFFFF"
        />

        {/* Teks Verified */}
        <text
          x="28"
          y="102"
          fill="#FFFFFF"
          fontSize="21"
          fontWeight="700"
          style={{ fontFamily: "var(--font-body), sans-serif" }}
        >
          Verified
        </text>

        {/* Nama sertifikat pada area putih */}
        <text
          x="216"
          y={line2 ? 243 : 254}
          textAnchor="end"
          fill="#475569"
          fontSize={line1.length > 22 ? "10" : "11"}
          fontWeight="600"
          style={{ fontFamily: "var(--font-body), sans-serif" }}
        >
          {line1}
        </text>
        {line2 && (
          <text
            x="216"
            y="258"
            textAnchor="end"
            fill="#475569"
            fontSize={line2.length > 26 ? "9.5" : "10.5"}
            fontWeight="500"
            style={{ fontFamily: "var(--font-body), sans-serif" }}
          >
            {line2}
          </text>
        )}
      </g>
    </svg>
  );
}

export default function Certificates() {
  return (
    <section id="sertifikat" className="section-rule py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          index="06"
          eyebrow="SERTIFIKAT"
          title="Sertifikasi Kompetensi"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {education.certifications.map(
            (
              cert: {
                title: string;
                issuer: string;
                verified: boolean;
                note?: string;
              },
              i
            ) => (
              <motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="skill-card group flex flex-col items-center rounded-2xl border border-ink-line p-6 text-center transition-all duration-500 hover:border-accent/40 md:p-7"
            >
              <NetAcadBadge title={cert.title} />

              <h3 className="mt-6 font-display text-lg font-semibold leading-snug text-paper">
                {cert.title}
              </h3>
              <p className="mt-1.5 font-mono text-xs text-muted">
                {cert.issuer}
              </p>
              {cert.note && (
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {cert.note}
                </p>
              )}

              {cert.verified && (
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] text-accent">
                  <BadgeCheck size={12} />
                  TERVERIFIKASI
                </span>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
