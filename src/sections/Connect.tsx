"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy, Mail, Phone } from "lucide-react";

const EMAIL_ADDRESS = "jayjayjomoc@gmail.com";

const Facebook = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Instagram = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const contacts = [
  {
    index: "01",
    label: "Email",
    value: EMAIL_ADDRESS,
    href: `mailto:${EMAIL_ADDRESS}`,
    icon: Mail,
    external: false,
    copyable: true,
  },
  {
    index: "02",
    label: "Facebook",
    value: "Ronnel P. Jomoc Jr.",
    href: "https://www.facebook.com/ronnel.polsotin.jomoc",
    icon: Facebook,
    external: true,
    copyable: false,
  },
  {
    index: "03",
    label: "Instagram",
    value: "@rawnnel",
    href: "https://instagram.com/rawnnel",
    icon: Instagram,
    external: true,
    copyable: false,
  },
  {
    index: "04",
    label: "Contact Number",
    value: "+63 9100081973",
    href: "tel:+639100081973",
    icon: Phone,
    external: false,
    copyable: false,
  },
];

const formatManilaTime = () =>
  new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(new Date());

export default function Connect() {
  const [emailCopied, setEmailCopied] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const copyResetTimer = useRef<number | null>(null);

  const revealViewport = { once: true, amount: 0.12 };
  const cardViewport = { once: true, amount: 0.08 };

  useEffect(() => {
    const updateClock = () => setLocalTime(formatManilaTime());
    updateClock();
    const intervalId = window.setInterval(updateClock, 1000);

    return () => {
      window.clearInterval(intervalId);
      if (copyResetTimer.current !== null) {
        window.clearTimeout(copyResetTimer.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = EMAIL_ADDRESS;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setEmailCopied(true);
    if (copyResetTimer.current !== null) {
      window.clearTimeout(copyResetTimer.current);
    }
    copyResetTimer.current = window.setTimeout(() => {
      setEmailCopied(false);
    }, 2200);
  }, []);

  const textVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="connect"
      className="relative w-full overflow-hidden border-t border-neutral-900 bg-[#050505] py-20 md:py-28"
    >
      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-12 2xl:max-w-[1400px]">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 xl:gap-20">
          {/* Left Column: Editorial Statement, Availability, Copy Action & Status Bar */}
          <div className="flex min-w-0 flex-col justify-between gap-10">
            <div className="@container min-w-0">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">
                  Let&apos;s collaborate
                </span>
              </div>

              <motion.h3
                initial="hidden"
                whileInView="visible"
                viewport={revealViewport}
                variants={textVariants}
                className="mb-6 font-display text-[length:min(3.75rem,8.5cqw)] font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:mb-8"
              >
                Let&apos;s build
                <br />
                something
                <br />
                <span>remarkable.</span>
              </motion.h3>

              <p className="mb-6 max-w-md text-sm font-light leading-relaxed text-neutral-400">
                Have a project in mind, looking to hire a junior full-stack web developer, or simply want to chat about
                development systems? Get in touch and let&apos;s start the discussion.
              </p>
            </div>

            {/* 2-Item Monochrome Status Bar */}
            <div className="grid grid-cols-1 gap-4 border-t border-neutral-900 pt-6 sm:grid-cols-2 sm:gap-6">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-neutral-600">
                  Location
                </span>
                <span
                  className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-300"
                  title="Antipolo City, Rizal, Philippines"
                >
                  ANTIPOLO CITY, PH
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-600">
                  Rizal, Philippines
                </span>
              </div>

              <div className="flex flex-col gap-1 sm:border-l sm:border-neutral-900 sm:pl-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-neutral-600">
                  Local Time
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] tabular-nums text-neutral-300">
                  {localTime ? `${localTime} · GMT+8` : "--:--:-- · GMT+8"}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-600">
                  Philippine Standard Time
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Numbered Contact Channel Cards */}
          <div className="flex min-w-0 w-full flex-col justify-center space-y-4">
            {contacts.map((contact, idx) => {
              const Icon = contact.icon;

              return (
                <motion.div
                  key={contact.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={cardViewport}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" }}
                  className="group relative rounded-sm border border-neutral-900 bg-neutral-950/60 transition-all duration-300 hover:border-white/60 hover:bg-neutral-950"
                >
                  <div className="flex items-center justify-between gap-4 p-4 sm:p-6">
                    <a
                      href={contact.href}
                      target={contact.external ? "_blank" : undefined}
                      rel={contact.external ? "noopener noreferrer" : undefined}
                      data-cursor="OPEN"
                      className="flex min-w-0 flex-1 items-center gap-3.5 text-left after:absolute after:inset-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-white sm:gap-4 hover-target"
                    >
                      <span className="hidden w-6 shrink-0 font-mono text-[11px] tracking-[0.2em] text-neutral-600 transition-colors duration-300 group-hover:text-neutral-300 sm:inline-block">
                        {contact.index}
                      </span>

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-neutral-800 bg-black text-neutral-400 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                        <Icon size={16} aria-hidden="true" />
                      </div>

                      <div className="min-w-0">
                        <span className="mb-0.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                          <span className="sm:hidden">{contact.index}</span>
                          <span>{contact.label}</span>
                        </span>
                        <span className="block break-words font-sans text-sm text-white transition-colors duration-300 group-hover:text-neutral-200 sm:text-base">
                          {contact.value}
                        </span>
                      </div>
                    </a>

                    <div className="relative z-10 flex shrink-0 items-center gap-2.5">
                      {contact.copyable && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label={emailCopied ? "Email copied" : "Copy email address"}
                          title={emailCopied ? "Email copied" : "Copy email address"}
                          className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-white hover-target ${
                            emailCopied
                              ? "border-white bg-white text-black"
                              : "border-neutral-800 bg-black text-neutral-400 hover:border-white hover:bg-white hover:text-black"
                          }`}
                        >
                          {emailCopied ? (
                            <>
                              <Check size={12} aria-hidden="true" />
                              <span className="hidden sm:inline">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} aria-hidden="true" />
                              <span className="hidden sm:inline">Copy</span>
                            </>
                          )}
                        </button>
                      )}

                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="pointer-events-none text-neutral-600 transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-white"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
