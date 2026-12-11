"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const FINE_POINTER_QUERY =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, select, textarea, .hover-target, [data-cursor]';

function subscribeFinePointer(callback: () => void) {
  const mql = window.matchMedia(FINE_POINTER_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

export default function CustomCursor() {
  const isEnabled = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );
  const prefersReducedMotion = useReducedMotion();

  const [hovered, setHovered] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = prefersReducedMotion
    ? { damping: 60, stiffness: 1000, mass: 0.1 }
    : { damping: 28, stiffness: 320, mass: 0.45 };

  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (!isEnabled) return;

    const inspectElement = (node: EventTarget | null) => {
      const element = node instanceof HTMLElement ? node : null;
      const cursorTarget = element?.closest<HTMLElement>("[data-cursor]");
      const label = cursorTarget?.getAttribute("data-cursor")?.trim() || null;

      setCursorLabel(label);
      setHovered(Boolean(label || element?.closest(INTERACTIVE_SELECTOR)));
    };

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
      inspectElement(e.target);
    };

    const handleMouseOver = (e: MouseEvent) => {
      inspectElement(e.target);
    };

    const handleMouseOut = (e: MouseEvent) => {
      const related = e.relatedTarget instanceof HTMLElement ? e.relatedTarget : null;
      if (!related) {
        setHovered(false);
        setCursorLabel(null);
        return;
      }
      inspectElement(related);
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => {
      setIsVisible(false);
      setHovered(false);
      setCursorLabel(null);
      setIsPressed(false);
    };
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, [cursorX, cursorY, isEnabled]);

  if (!isEnabled) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <>
      {/* Standard Monochrome Mix-Blend Ring (hidden smoothly when labeled pill is active) */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 h-8 w-8 rounded-full border border-white pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isVisible && !hasLabel ? 1 : 0,
          scale: isPressed ? 0.85 : hovered ? 1.55 : 1,
          backgroundColor: hovered
            ? "rgba(255, 255, 255, 1)"
            : "rgba(255, 255, 255, 0)",
        }}
        transition={{
          type: "tween",
          ease: "easeOut",
          duration: prefersReducedMotion ? 0.05 : 0.18,
        }}
      />

      {/* Contextual Monochrome Label Pill (for data-cursor="OPEN" | "ZOOM" | "VIEW" | "COPY") */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <AnimatePresence mode="wait">
          {isVisible && cursorLabel && (
            <motion.div
              key={cursorLabel}
              initial={{ opacity: 0, scale: 0.72 }}
              animate={{
                opacity: 1,
                scale: isPressed ? 0.92 : 1,
              }}
              exit={{ opacity: 0, scale: 0.78 }}
              transition={{
                duration: prefersReducedMotion ? 0.05 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex h-8 items-center justify-center rounded-full border border-white/90 bg-white px-3.5 text-black shadow-[0_10px_28px_rgba(0,0,0,0.65)]"
            >
              <span className="font-mono text-[10px] font-medium uppercase leading-none tracking-[0.2em] whitespace-nowrap">
                {cursorLabel}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Precision Inner Dot */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-white pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: hovered || hasLabel ? 0 : isPressed ? 0.7 : 1,
        }}
        transition={{
          duration: prefersReducedMotion ? 0.05 : 0.14,
        }}
      />
    </>
  );
}
