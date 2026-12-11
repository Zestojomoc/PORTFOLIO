"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";

const socialLinks = [
  {
    label: "EMAIL",
    href: "mailto:jayjayjomoc@gmail.com",
    external: false,
  },
  {
    label: "FB",
    href: "https://www.facebook.com/ronnel.polsotin.jomoc",
    external: true,
  },
  {
    label: "IG",
    href: "https://instagram.com/rawnnel",
    external: true,
  },
] as const;

const noopSubscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export default function Footer() {
  const currentYear = useSyncExternalStore(
    noopSubscribe,
    getClientYear,
    getServerYear
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full border-t border-neutral-900 bg-black py-10 md:py-12">
      <div className="max-w-7xl 2xl:max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Copyright */}
          <p className="text-[11px] text-neutral-500 font-mono text-center md:text-left">
            &copy; {currentYear} Ronnel Jomoc Jr. All rights reserved.
          </p>

          {/* Right: Socials & Back to Top */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-4 gap-y-3 text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500">
            <div className="flex items-center gap-x-3">
              {socialLinks.map((social, idx) => (
                <span key={social.label} className="inline-flex items-center gap-x-3">
                  {idx > 0 && (
                    <span className="text-neutral-800" aria-hidden="true">
                      /
                    </span>
                  )}
                  <a
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    data-cursor="OPEN"
                    className="transition-colors duration-300 hover:text-white hover-target focus-visible:outline-none focus-visible:text-white"
                  >
                    {social.label}
                  </a>
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 border border-neutral-800 bg-neutral-950/70 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-300 transition-colors duration-300 hover:border-white hover:bg-white hover:text-black hover-target focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
              aria-label="Back to top"
            >
              <span>BACK TO TOP</span>
              <ArrowUp
                size={12}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
