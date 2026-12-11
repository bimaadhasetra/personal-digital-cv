"use client";

/**
 * BackgroundDecor — overlay dekoratif global yang terpisah dari konten halaman.
 * Dot grid + floating orb + horizontal scan lines halus untuk menghilangkan kesan polos.
 */
export default function BackgroundDecor() {
  return (
    <>
      {/* Dot grid pattern */}
      <div className="bg-dot-grid" aria-hidden />

      {/* Floating orbs */}
      <div className="bg-orbs" aria-hidden />

      {/* Scan line horizontal halus */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, rgba(59,130,246,0.5) 0px, rgba(59,130,246,0.5) 1px, transparent 1px, transparent 80px)",
        }}
      />

      {/* Noise texture */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />
    </>
  );
}
