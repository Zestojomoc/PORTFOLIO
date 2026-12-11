"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { id: "hero", index: "01", name: "Who", href: "/#hero" },
  { id: "projects", index: "02", name: "Projects", href: "/#projects" },
  {
    id: "certifications",
    index: "03",
    name: "Certifications",
    href: "/#certifications",
  },
  { id: "stack", index: "04", name: "Tech Stack", href: "/#stack" },
  { id: "outside-the-ide", index: "05", name: "Outside", href: "/#outside-the-ide" },
  { id: "connect", index: "06", name: "Contact", href: "/#connect" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const isProjectsPage = pathname === "/projects";
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const currentActiveSection = isProjectsPage ? "projects" : activeSection;

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  // Scrollspy tracking active section across variable section heights
  useEffect(() => {
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 24);

      const nearBottom =
        window.innerHeight + scrollPosition >=
        document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        setActiveSection("connect");
        return;
      }

      const activationOffset = Math.min(window.innerHeight * 0.32, 240);
      let currentId: string = navLinks[0].id;

      for (const link of navLinks) {
        const section = document.getElementById(link.id);
        if (!section) continue;
        const { top } = section.getBoundingClientRect();
        if (top <= activationOffset) {
          currentId = link.id;
        }
      }

      setActiveSection(currentId);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  // ESC-to-close + body scroll lock for mobile drawer
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
          isScrolled
            ? "border-neutral-800/90 bg-black/82 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.65)]"
            : "border-neutral-900/90 bg-black/55 backdrop-blur-md"
        }`}
      >
        {/* Top 1px monochrome scroll-progress hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 h-px bg-white/10"
        >
          <motion.div
            style={{ scaleX }}
            className="h-full w-full origin-left bg-white/95 shadow-[0_0_8px_rgba(255,255,255,0.4)]"
          />
        </div>

        <div
          className={`max-w-7xl 2xl:max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between transition-[height] duration-300 ${
            isScrolled ? "h-16 md:h-[70px]" : "h-20"
          }`}
        >
          {/* Logo */}
          <Link
            href="/#hero"
            onClick={() => {
              setActiveSection("hero");
              setIsOpen(false);
            }}
            aria-label="Go to top"
            className="inline-flex h-14 w-14 md:h-16 md:w-16 shrink-0 items-center justify-center overflow-hidden hover-target focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
          >
            <Image
              src="/icon-logo.png"
              alt="Ronnel P. Jomoc Jr. icon"
              width={64}
              height={64}
              className="h-11 w-11 md:h-14 md:w-14 scale-110 object-contain object-[center_22%] drop-shadow-[0_0_10px_rgba(255,255,255,0.18)]"
              unoptimized
              preload
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-5 lg:gap-7 xl:gap-9"
          >
            {navLinks.map((link) => {
              const isActive = currentActiveSection === link.id;

              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 hover-target font-mono whitespace-nowrap focus-visible:outline-none focus-visible:text-white ${
                    isActive
                      ? "text-white"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="pointer-events-none absolute right-0 -bottom-1 left-0 flex items-center justify-center"
                    >
                      <span className="h-px w-full bg-white" />
                    </motion.span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-neutral-800 bg-neutral-950/70 text-white hover:border-white transition-colors duration-200 hover-target focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-30 bg-black/96 backdrop-blur-xl pt-24 pb-8 px-6 flex flex-col justify-between md:hidden overflow-y-auto"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between border-b border-neutral-900 pb-4 mb-6">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-500">
                  Index / Navigation
                </span>
              </div>

              <nav aria-label="Mobile primary" className="flex flex-col">
                {navLinks.map((link, idx) => {
                  const isActive = currentActiveSection === link.id;

                  return (
                    <motion.div
                      key={link.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{
                        duration: 0.28,
                        delay: idx * 0.045,
                        ease: "easeOut",
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => {
                          setActiveSection(link.id);
                          setIsOpen(false);
                        }}
                        aria-current={isActive ? "location" : undefined}
                        className={`group flex items-baseline justify-between border-b border-neutral-900/90 py-4 transition-colors duration-300 ${
                          isActive
                            ? "text-white"
                            : "text-neutral-400 hover:text-white"
                        }`}
                      >
                        <span className="flex items-baseline gap-4">
                          <span
                            className={`font-mono text-xs tracking-widest ${
                              isActive ? "text-white" : "text-neutral-600"
                            }`}
                          >
                            {link.index}
                          </span>
                          <span className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wider">
                            {link.name}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className={`transition-transform duration-300 ${
                            isActive
                              ? "text-white"
                              : "text-neutral-700 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          }`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.25, duration: 0.25 }}
              className="pt-8 border-t border-neutral-900 flex flex-col gap-2"
            >
              <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-600 font-mono">
                Direct Contact
              </span>
              <a
                href="mailto:jayjayjomoc@gmail.com"
                className="text-sm font-mono text-neutral-300 hover:text-white transition-colors"
              >
                jayjayjomoc@gmail.com
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
