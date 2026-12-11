"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  X,
  ZoomIn,
} from "lucide-react";

type Certification = {
  code: string;
  title: string;
  issuer: string;
  description: string;
  image: string | null;
  certificateUrl: string | null;
};

const certifications: Certification[] = [
  {
    code: "CERT 01",
    title: "Exploring Networking with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy",
    description: "Network simulation and basic network configuration.",
    image: "/certificates/cisco-packet-tracer.png",
    certificateUrl: "/certificates/cisco-packet-tracer.pdf",
  },
  {
    code: "CERT 02",
    title: "Network Addressing and Basic Troubleshooting",
    issuer: "Cisco Networking Academy",
    description:
      "IP addressing, network connectivity checks, and basic troubleshooting.",
    image: "/certificates/network-addressing-troubleshooting.png",
    certificateUrl: "/certificates/network-addressing-troubleshooting.pdf",
  },
];

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

export default function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState<number | null>(
    null
  );

  const navigateCertificate = useCallback((direction: -1 | 1) => {
    setSelectedCertificate((current) => {
      if (current === null) return null;
      const total = certifications.length;
      for (let step = 1; step <= total; step += 1) {
        const nextIndex = (current + direction * step + total) % total;
        if (certifications[nextIndex].image) {
          return nextIndex;
        }
      }
      return current;
    });
  }, []);

  useEffect(() => {
    if (selectedCertificate === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigateCertificate(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        navigateCertificate(1);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCertificate, navigateCertificate]);

  const activeCertificate =
    selectedCertificate !== null ? certifications[selectedCertificate] : null;
  const totalCount = String(certifications.length).padStart(2, "0");

  return (
    <section
      id="certifications"
      className="relative w-full overflow-hidden border-t border-neutral-900 bg-[#050505] py-20 md:py-28"
    >
      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-12 2xl:max-w-[1400px]">
        {/* Editorial Split Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-12 flex flex-col gap-6 border-b border-neutral-900 pb-8 md:mb-16 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <span className="mb-2 block font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">
              Learning &amp; Training
            </span>
            <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-white md:text-4xl">
              Certifications
            </h3>
            <p className="mt-4 text-sm font-light leading-relaxed text-neutral-400 md:text-base">
              Certifications and training that support my development and
              networking skills.
            </p>
          </div>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {certifications.map((certification, index) => (
            <motion.article
              key={certification.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: "easeOut",
              }}
              className="group relative flex min-w-0 flex-col border border-neutral-900 bg-neutral-950/60 p-5 transition-colors duration-500 hover:border-neutral-600 sm:p-6"
            >
              {/* Subtle Architectural Corner Ticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-px -top-px h-2.5 w-2.5 border-l border-t border-neutral-600 transition-colors duration-500 group-hover:border-white"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-px -top-px h-2.5 w-2.5 border-r border-t border-neutral-600 transition-colors duration-500 group-hover:border-white"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-neutral-600 transition-colors duration-500 group-hover:border-white"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-neutral-600 transition-colors duration-500 group-hover:border-white"
              />

              {/* Top Metadata Row */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-neutral-900/90 pb-3.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white">
                  {certification.code}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                  <ShieldCheck
                    size={12}
                    className="text-neutral-300"
                    aria-hidden="true"
                  />
                  <span>{certification.issuer}</span>
                </span>
              </div>

              {/* Certificate Preview Frame */}
              <div className="relative mb-6 flex aspect-[16/10] items-center justify-center overflow-hidden border border-neutral-800/90 bg-black sm:mb-7">
                {certification.image ? (
                  <button
                    type="button"
                    data-cursor="ZOOM"
                    onClick={() => setSelectedCertificate(index)}
                    className="group/image absolute inset-0 block cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-inset"
                    aria-label={`Inspect ${certification.title} certificate`}
                  >
                    <Image
                      src={certification.image}
                      alt={`${certification.title} certificate`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] group-hover/image:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-60 transition-opacity duration-300 md:opacity-0 md:group-hover/image:opacity-100"
                    />
                  </button>
                ) : (
                  <div className="flex flex-col items-center gap-3 text-center transition-transform duration-500 group-hover:scale-[1.025]">
                    <Award
                      size={30}
                      className="text-neutral-500"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-600">
                      Certificate preview
                    </span>
                  </div>
                )}
              </div>

              {/* Card Body & Footer */}
              <div className="flex flex-1 flex-col">
                <h4 className="font-display text-2xl font-bold leading-tight text-white sm:text-[1.7rem]">
                  {certification.title}
                </h4>
                <p className="mt-3.5 text-sm font-light leading-relaxed text-neutral-400">
                  {certification.description}
                </p>

                <div className="mt-auto pt-7">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-900 pt-5">
                    {certification.image ? (
                      <button
                        type="button"
                        data-cursor="ZOOM"
                        onClick={() => setSelectedCertificate(index)}
                        className="inline-flex items-center gap-2 border border-neutral-800 bg-black px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-200 transition-colors duration-300 hover:border-white hover:bg-white hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <ZoomIn size={13} aria-hidden="true" />
                        <span>Inspect</span>
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-2 border border-neutral-900 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-600">
                        <ZoomIn size={13} aria-hidden="true" />
                        <span>Inspect</span>
                      </span>
                    )}

                    {certification.certificateUrl ? (
                      <a
                        href={certification.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="OPEN"
                        className="group/pdf inline-flex items-center gap-1.5 border-b border-white/80 pb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-neutral-400 hover:text-neutral-300"
                      >
                        <span>Open PDF</span>
                        <ArrowUpRight
                          size={14}
                          className="transition-transform duration-300 group-hover/pdf:-translate-y-0.5 group-hover/pdf:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <span
                        className="inline-flex items-center gap-1.5 border-b border-neutral-800 pb-1 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-600"
                        title="Add a certificate URL to enable this link"
                      >
                        <span>Open PDF</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Obsidian Lightbox Modal */}
      <AnimatePresence>
        {selectedCertificate !== null && activeCertificate?.image && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCertificate(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCertificate.title} certificate preview`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden border border-neutral-800 bg-[#050505] shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
              onClick={(event) => event.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-900 bg-black/80 px-4 py-3.5 sm:px-6">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="shrink-0 border border-neutral-800 bg-neutral-950 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-white">
                    {formatIndex(selectedCertificate)} / {totalCount}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-white sm:text-base">
                      {activeCertificate.title}
                    </p>
                    <p className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                      {activeCertificate.issuer}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  {activeCertificate.certificateUrl && (
                    <a
                      href={activeCertificate.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/modal-pdf inline-flex items-center gap-1.5 border border-neutral-800 bg-neutral-950 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-200 transition-colors duration-200 hover:border-white hover:bg-white hover:text-black"
                    >
                      <span>Open PDF</span>
                      <ArrowUpRight
                        size={13}
                        className="transition-transform duration-200 group-hover/modal-pdf:-translate-y-0.5 group-hover/modal-pdf:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(null)}
                    className="grid h-9 w-9 place-items-center border border-neutral-800 bg-neutral-950 text-neutral-300 transition-colors duration-200 hover:border-white hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label="Close certificate preview"
                  >
                    <X size={17} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Modal Image Viewport */}
              <div className="relative flex-1 bg-black p-4 sm:p-8">
                <div className="relative h-full w-full">
                  <Image
                    key={activeCertificate.image}
                    src={activeCertificate.image}
                    alt={`${activeCertificate.title} certificate`}
                    fill
                    sizes="(max-width: 768px) 100vw, 1200px"
                    className="object-contain"
                    preload
                  />
                </div>
              </div>

              {/* Modal Bottom Navigation Bar */}
              <div className="flex items-center justify-between gap-4 border-t border-neutral-900 bg-black/80 px-4 py-3 sm:px-6">
                <p className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 sm:block">
                  Use &larr; / &rarr; to switch &bull; ESC to close
                </p>
                <div className="ml-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateCertificate(-1)}
                    className="inline-flex items-center gap-1.5 border border-neutral-800 bg-neutral-950 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-300 transition-colors duration-200 hover:border-white hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label="Previous certificate"
                  >
                    <ChevronLeft size={14} aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateCertificate(1)}
                    className="inline-flex items-center gap-1.5 border border-neutral-800 bg-neutral-950 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-300 transition-colors duration-200 hover:border-white hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label="Next certificate"
                  >
                    <span>Next</span>
                    <ChevronRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
