"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Calendar, GraduationCap, User } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { education, type CertificationItem } from "@/data/portfolio";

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

function ToeicBadge({ total, dateOfTest }: { total: number; dateOfTest: string }) {
  const gradId = useId();
  const ringId = useId();

  return (
    <svg
      viewBox="0 0 240 286"
      role="img"
      aria-label={`Lencana TOEIC International dengan total skor ${total}`}
      className="h-auto w-40 shrink-0 drop-shadow-lg transition-transform duration-500 group-hover:scale-[1.03] sm:w-44"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0F2954" />
          <stop offset="55%" stopColor="#081631" />
          <stop offset="100%" stopColor="#143D7A" />
        </linearGradient>
        <linearGradient id={ringId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="50%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>

      {/* Bingkai luar */}
      <rect width="240" height="286" rx="22" fill={`url(#${gradId})`} />
      <rect
        x="4"
        y="4"
        width="232"
        height="278"
        rx="19"
        fill="none"
        stroke={`url(#${ringId})`}
        strokeWidth="2.5"
        opacity="0.85"
      />

      {/* Ornamen globe garis lintang/bujur di bagian atas */}
      <g transform="translate(120, 48)" opacity="0.9">
        <circle r="20" fill="none" stroke="#60A5FA" strokeWidth="1.5" />
        <ellipse cx="0" cy="0" rx="9" ry="20" fill="none" stroke="#60A5FA" strokeWidth="1.2" />
        <line x1="-20" y1="0" x2="20" y2="0" stroke="#60A5FA" strokeWidth="1.2" />
        <path d="M -17 -9 Q 0 -4 17 -9" fill="none" stroke="#93C5FD" strokeWidth="1" />
        <path d="M -17 9 Q 0 4 17 9" fill="none" stroke="#93C5FD" strokeWidth="1" />
        <circle cx="14" cy="-14" r="3" fill="#FBBF24" />
      </g>

      {/* Judul TOEIC INTERNATIONAL */}
      <text
        x="120"
        y="94"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="24"
        fontWeight="800"
        letterSpacing="3"
        style={{ fontFamily: "var(--font-body), sans-serif" }}
      >
        TOEIC
      </text>
      <text
        x="120"
        y="112"
        textAnchor="middle"
        fill="#93C5FD"
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="2.4"
        style={{ fontFamily: "var(--font-mono), monospace" }}
      >
        INTERNATIONAL
      </text>

      {/* Lingkaran skor total */}
      <circle
        cx="120"
        cy="174"
        r="46"
        fill="#061024"
        stroke={`url(#${ringId})`}
        strokeWidth="3.5"
      />
      <circle
        cx="120"
        cy="174"
        r="39"
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <text
        x="120"
        y="156"
        textAnchor="middle"
        fill="#93C5FD"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="1.6"
        style={{ fontFamily: "var(--font-mono), monospace" }}
      >
        TOTAL SCORE
      </text>
      <text
        x="120"
        y="189"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="30"
        fontWeight="800"
        style={{ fontFamily: "var(--font-display), serif" }}
      >
        {total}
      </text>
      <text
        x="120"
        y="204"
        textAnchor="middle"
        fill="#FBBF24"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="1.2"
        style={{ fontFamily: "var(--font-mono), monospace" }}
      >
        LISTENING &amp; READING
      </text>

      {/* Pita tanggal tes di bagian bawah */}
      <rect x="22" y="238" width="196" height="28" rx="14" fill="rgba(59,130,246,0.18)" stroke="rgba(96,165,250,0.4)" />
      <text
        x="120"
        y="256"
        textAnchor="middle"
        fill="#E0F2FE"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.8"
        style={{ fontFamily: "var(--font-mono), monospace" }}
      >
        {dateOfTest.toUpperCase()}
      </text>
    </svg>
  );
}

export default function Certificates() {
  const netacadCerts = education.certifications.filter((c) => !c.details);
  const toeicCerts = education.certifications.filter(
    (c): c is CertificationItem & { details: NonNullable<CertificationItem["details"]> } =>
      Boolean(c.details)
  );

  return (
    <section id="sertifikat" className="section-rule py-24 md:py-32">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          index="06"
          eyebrow="SERTIFIKAT"
          title="Sertifikasi dan Kemampuan Bahasa"
        />

        {/* Kartu Sertifikat NetAcad */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {netacadCerts.map((cert, i) => (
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
                <div className="mt-auto pt-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] text-accent">
                    <BadgeCheck size={12} />
                    TERVERIFIKASI
                  </span>
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Kartu Sertifikat TOEIC International */}
        {toeicCerts.map((cert) => (
          <motion.article
            key={cert.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="skill-card group mt-6 flex flex-col items-center gap-8 rounded-2xl border border-ink-line p-6 transition-all duration-500 hover:border-accent/40 md:flex-row md:p-8"
          >
            <ToeicBadge
              total={cert.details.total}
              dateOfTest={cert.details.dateOfTest}
            />

            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <h3 className="font-display text-2xl font-semibold text-paper">
                  {cert.title}
                </h3>
                {cert.verified && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] text-accent">
                    <BadgeCheck size={12} />
                    SKOR RESMI
                  </span>
                )}
              </div>
              <p className="mt-1 font-mono text-xs text-muted">
                {cert.issuer}
              </p>

              {/* Identitas peserta (tanpa kolom Number) */}
              <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-muted md:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <User size={13} className="text-accent" />
                  <strong className="font-medium text-paper">{cert.details.name}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  NIM: <strong className="text-paper">{cert.details.nim}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap size={13} className="text-accent" />
                  Kelas <strong className="font-mono text-paper">{cert.details.className}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} className="text-accent" />
                  {cert.details.dateOfTest}
                </span>
              </div>

              {/* Rincian skor */}
              <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-md md:mx-0">
                <div className="rounded-xl border border-ink-line px-4 py-3 text-center">
                  <p className="font-mono text-[10px] tracking-widest text-muted">
                    LISTENING
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-paper">
                    {cert.details.listening}
                  </p>
                </div>
                <div className="rounded-xl border border-ink-line px-4 py-3 text-center">
                  <p className="font-mono text-[10px] tracking-widest text-muted">
                    READING
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-paper">
                    {cert.details.reading}
                  </p>
                </div>
                <div className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-center">
                  <p className="font-mono text-[10px] tracking-widest text-accent">
                    TOTAL
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-accent">
                    {cert.details.total}
                  </p>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
