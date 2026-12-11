"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";

const photos = [
  { src: "/outside-the-ide/jay1.jpg", alt: "Outside the IDE photo 01", label: "Photo 01", width: 1536, height: 2048 },
  { src: "/outside-the-ide/jay2.jpg", alt: "Outside the IDE photo 02", label: "Photo 02", width: 1536, height: 2048 },
  { src: "/outside-the-ide/jay3.jpg", alt: "Outside the IDE photo 03", label: "Photo 03", width: 1224, height: 1848 },
  { src: "/outside-the-ide/jay4.jpg", alt: "Outside the IDE photo 04", label: "Photo 04", width: 1536, height: 2048 },
  { src: "/outside-the-ide/jay5.jpg", alt: "Outside the IDE photo 05", label: "Photo 05", width: 1536, height: 2048 },
  { src: "/outside-the-ide/jay6.jpg", alt: "Outside the IDE photo 06", label: "Photo 06", width: 1536, height: 2048 },
];

const stackPositions = [
  { x: "26%", y: 14, rotate: 3.5, scale: 0.94, opacity: 0.9, zIndex: 3 },
  { x: "48%", y: 30, rotate: 7, scale: 0.88, opacity: 0.58, zIndex: 2 },
  { x: "66%", y: 46, rotate: 10.5, scale: 0.82, opacity: 0.3, zIndex: 1 },
];

const formatFrameNumber = (index: number) => String(index + 1).padStart(2, "0");

export default function OutsideTheIDE() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const didSwipe = useRef(false);

  const totalFrames = String(photos.length).padStart(2, "0");
  const activePhoto = photos[activeIndex];
  const upcomingPhotos = stackPositions.map((position, stackIndex) => {
    const photoIndex = (activeIndex + stackIndex + 1) % photos.length;
    return {
      photo: photos[photoIndex],
      photoIndex,
      position,
      isNextCard: stackIndex === 0,
    };
  });

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((current) => (current + 1) % photos.length);
  }, []);

  const goPrevious = useCallback(() => {
    setDirection(-1);
    setActiveIndex((current) => (current - 1 + photos.length) % photos.length);
  }, []);

  const goToIndex = useCallback(
    (targetIndex: number) => {
      if (targetIndex === activeIndex) return;
      setDirection(targetIndex > activeIndex ? 1 : -1);
      setActiveIndex(targetIndex);
    },
    [activeIndex],
  );

  const stepLightbox = useCallback((delta: 1 | -1) => {
    setSelectedPhoto((current) => {
      if (current === null) return null;
      const nextIndex = (current + delta + photos.length) % photos.length;
      setDirection(delta);
      setActiveIndex(nextIndex);
      return nextIndex;
    });
  }, []);

  useEffect(() => {
    if (selectedPhoto === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedPhoto(null);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPhoto, stepLightbox]);

  return (
    <section
      id="outside-the-ide"
      className="relative w-full overflow-hidden border-t border-neutral-900 bg-black py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12 2xl:max-w-[1400px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left 5 Columns: Narrative, Frame Metadata & Controls */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="mb-3 block font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">
                Outside the IDE
              </span>
              <h3 className="font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
                Life beyond the code.
              </h3>
              <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-neutral-400 md:text-base">
                When I step away from the screen, I&apos;m usually out exploring, spending time with people, riding, or
                simply enjoying life outside the tech world. A few moments from when the laptop is closed.
              </p>
            </div>

            {/* Active Frame Metadata & Segmented Controls */}
            <div className="mt-10 border-t border-neutral-900 pt-6 lg:mt-12">
              <div className="flex items-baseline gap-3 font-mono">
                <span className="text-lg font-medium tracking-[0.12em] text-white">
                  {formatFrameNumber(activeIndex)}
                </span>
                <span className="text-xs tracking-[0.2em] text-neutral-600">/ {totalFrames}</span>
              </div>

              {/* 6 Clickable Segmented Monochrome Progress Bars */}
              <div
                className="mt-4 grid grid-cols-6 gap-2"
                role="tablist"
                aria-label="Gallery frames"
              >
                {photos.map((photo, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View frame ${formatFrameNumber(index)}`}
                      onClick={() => goToIndex(index)}
                      className="group py-2.5 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-white hover-target"
                    >
                      <span
                        className={`block h-[2px] w-full transition-all duration-300 ${
                          isActive
                            ? "bg-white"
                            : "bg-neutral-800 group-hover:bg-neutral-500"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Controls */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={goPrevious}
                    className="inline-flex items-center gap-2 border border-neutral-800 bg-neutral-950 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-300 transition-colors duration-300 hover:border-white hover:bg-white hover:text-black focus:outline-none focus-visible:ring-1 focus-visible:ring-white hover-target"
                    aria-label="Show previous photo"
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-2 border border-neutral-700 bg-neutral-950 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black focus:outline-none focus-visible:ring-1 focus-visible:ring-white hover-target"
                    aria-label="Show next photo"
                  >
                    Next
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Fanned Monochrome Gallery Deck */}
          <div className="lg:col-span-7">
            <div
              className="relative mx-auto h-[390px] w-full max-w-[540px] touch-pan-y select-none sm:h-[465px] md:h-[515px] lg:mx-0 lg:h-[515px] lg:max-w-none xl:h-[545px]"
              onPointerDown={(event) => {
                touchStartX.current = event.clientX;
                didSwipe.current = false;
              }}
              onPointerUp={(event) => {
                if (touchStartX.current === null) return;
                const distance = event.clientX - touchStartX.current;
                touchStartX.current = null;
                if (distance <= -45) {
                  didSwipe.current = true;
                  goNext();
                } else if (distance >= 45) {
                  didSwipe.current = true;
                  goPrevious();
                }
              }}
              onPointerCancel={() => {
                touchStartX.current = null;
                didSwipe.current = false;
              }}
            >
              {/* Peeking Stacked Frames */}
              {upcomingPhotos.map(({ photo, photoIndex, position, isNextCard }) => {
                const frameClasses =
                  "absolute left-1 top-3 w-[228px] border border-neutral-800 bg-neutral-950 p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] sm:left-3 sm:top-4 sm:w-[278px] sm:p-2 md:w-[310px] lg:left-2 lg:w-[305px] xl:left-4 xl:w-[330px]";

                const frameInner = (
                  <>
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">
                      <Image
                        src={photo.src}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 228px, (max-width: 768px) 278px, (max-width: 1280px) 310px, 330px"
                        className="object-cover brightness-[0.82] transition-all duration-500 group-hover:brightness-95"
                      />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between border-t border-neutral-900 px-1 pt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 sm:mt-2">
                      <span>
                        FRAME {formatFrameNumber(photoIndex)} / {totalFrames}
                      </span>
                      <span className="transition-colors duration-300 group-hover:text-neutral-200">
                        {isNextCard ? "NEXT" : "INSPECT"}
                      </span>
                    </div>
                  </>
                );

                if (isNextCard) {
                  return (
                    <motion.button
                      key={photo.src}
                      type="button"
                      onClick={() => {
                        if (didSwipe.current) {
                          didSwipe.current = false;
                          return;
                        }
                        goNext();
                      }}
                      className={`group text-left transition-colors duration-300 hover:border-neutral-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black hover-target ${frameClasses}`}
                      initial={{
                        opacity: 0,
                        x: position.x,
                        y: position.y,
                        rotate: position.rotate,
                        scale: position.scale,
                      }}
                      animate={{
                        opacity: position.opacity,
                        x: position.x,
                        y: position.y,
                        rotate: position.rotate,
                        scale: position.scale,
                      }}
                      whileHover={{ y: position.y - 4 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      style={{ zIndex: position.zIndex }}
                      aria-label={`Advance to frame ${formatFrameNumber(photoIndex)}`}
                      data-cursor="NEXT"
                    >
                      {frameInner}
                    </motion.button>
                  );
                }

                return (
                  <motion.div
                    key={photo.src}
                    className={`pointer-events-none ${frameClasses}`}
                    initial={{
                      opacity: 0,
                      x: position.x,
                      y: position.y,
                      rotate: position.rotate,
                      scale: position.scale,
                    }}
                    animate={{
                      opacity: position.opacity,
                      x: position.x,
                      y: position.y,
                      rotate: position.rotate,
                      scale: position.scale,
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    style={{ zIndex: position.zIndex }}
                    aria-hidden="true"
                  >
                    {frameInner}
                  </motion.div>
                );
              })}

              {/* Active Front Gallery Card */}
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.button
                  key={activePhoto.src}
                  type="button"
                  initial={{
                    opacity: 0,
                    x: direction === 1 ? "30%" : "-16%",
                    y: 10,
                    rotate: direction === 1 ? 4 : -5,
                    scale: 0.93,
                  }}
                  animate={{ opacity: 1, x: 0, y: 0, rotate: -1, scale: 1 }}
                  exit={{
                    opacity: 0,
                    x: direction === 1 ? "-18%" : "30%",
                    y: 6,
                    rotate: direction === 1 ? -6 : 4,
                    scale: 0.94,
                  }}
                  transition={{ duration: 0.48, ease: "easeInOut" }}
                  onClick={() => {
                    if (didSwipe.current) {
                      didSwipe.current = false;
                      return;
                    }
                    setSelectedPhoto(activeIndex);
                  }}
                  data-cursor="VIEW"
                  className="group absolute left-1 top-3 z-10 w-[228px] border border-neutral-800 bg-neutral-950 p-1.5 text-left shadow-[0_24px_60px_rgba(0,0,0,0.85)] transition-colors duration-300 hover:border-neutral-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black hover-target sm:left-3 sm:top-4 sm:w-[278px] sm:p-2 md:w-[310px] lg:left-2 lg:w-[305px] xl:left-4 xl:w-[330px]"
                  aria-label={`Inspect ${activePhoto.label.toLowerCase()} in lightbox`}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      fill
                      preload
                      sizes="(max-width: 640px) 228px, (max-width: 768px) 278px, (max-width: 1280px) 310px, 330px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between border-t border-neutral-900 px-1 pt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] sm:mt-2">
                    <span className="text-neutral-300">
                      FRAME {formatFrameNumber(activeIndex)} / {totalFrames}
                    </span>
                    <span className="inline-flex items-center gap-1 text-neutral-500 transition-colors duration-300 group-hover:text-white">
                      INSPECT
                      <ArrowUpRight size={11} aria-hidden="true" />
                    </span>
                  </div>
                </motion.button>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Monochrome Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo preview: Frame ${formatFrameNumber(selectedPhoto)} of ${totalFrames}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative flex max-h-full w-full max-w-4xl flex-col border border-neutral-800 bg-neutral-950 p-2 shadow-[0_30px_90px_rgba(0,0,0,0.95)] sm:p-3"
              onClick={(event) => event.stopPropagation()}
            >
              {/* Lightbox Top Bar */}
              <div className="mb-2 flex items-center justify-between border-b border-neutral-900 px-1 pb-2 font-mono text-[11px] uppercase tracking-[0.2em] sm:mb-3 sm:pb-2.5">
                <div className="flex items-center gap-3 text-neutral-300">
                  <span>
                    FRAME {formatFrameNumber(selectedPhoto)} / {totalFrames}
                  </span>
                  <span className="hidden text-neutral-600 sm:inline">&middot;</span>
                  <span className="hidden text-neutral-500 sm:inline">{photos[selectedPhoto].label}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(null)}
                  className="inline-flex items-center gap-1.5 border border-neutral-800 bg-black px-2.5 py-1 text-[10px] tracking-[0.18em] text-neutral-300 transition-colors hover:border-white hover:bg-white hover:text-black focus:outline-none focus-visible:ring-1 focus-visible:ring-white hover-target"
                  aria-label="Close photo preview"
                >
                  <span>ESC</span>
                  <X size={13} aria-hidden="true" />
                </button>
              </div>

              {/* Lightbox Image Stage */}
              <div className="relative flex items-center justify-center overflow-hidden bg-black">
                <Image
                  src={photos[selectedPhoto].src}
                  alt={photos[selectedPhoto].alt}
                  width={photos[selectedPhoto].width}
                  height={photos[selectedPhoto].height}
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                  preload
                />
              </div>

              {/* Lightbox Bottom Navigation Strip */}
              <div className="mt-2 flex items-center justify-between border-t border-neutral-900 px-1 pt-2 font-mono text-[10px] uppercase tracking-[0.18em] sm:mt-3 sm:pt-2.5">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  className="inline-flex items-center gap-2 border border-neutral-800 bg-black px-3 py-1.5 text-neutral-300 transition-colors hover:border-white hover:bg-white hover:text-black focus:outline-none focus-visible:ring-1 focus-visible:ring-white hover-target"
                  aria-label="Show previous photo"
                >
                  <ArrowLeft size={13} aria-hidden="true" />
                  Prev
                </button>
                <span className="hidden text-neutral-600 sm:inline">Use arrow keys to navigate</span>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  className="inline-flex items-center gap-2 border border-neutral-800 bg-black px-3 py-1.5 text-white transition-colors hover:border-white hover:bg-white hover:text-black focus:outline-none focus-visible:ring-1 focus-visible:ring-white hover-target"
                  aria-label="Show next photo"
                >
                  Next
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
