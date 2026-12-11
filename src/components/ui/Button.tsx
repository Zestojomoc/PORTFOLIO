import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "outline" | "solid" | "text";
  size?: "sm" | "md";
  children: React.ReactNode;
}

export default function Button({
  variant = "outline",
  size = "md",
  children,
  className,
  ...props
}: ButtonProps) {
  const isBoxed = variant === "outline" || variant === "solid";

  return (
    <button
      className={cn(
        "group relative isolate inline-flex items-center justify-center overflow-hidden font-mono uppercase transition-[color,border-color,background-color,transform,box-shadow] duration-300 ease-out hover-target select-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black",
        isBoxed && size === "md" && "px-8 py-4 text-xs tracking-[0.18em]",
        isBoxed && size === "sm" && "px-5 py-2.5 text-[11px] tracking-[0.16em]",
        variant === "text" && size === "md" && "px-0 py-2 text-xs tracking-[0.18em]",
        variant === "text" && size === "sm" && "px-0 py-1.5 text-[11px] tracking-[0.16em]",
        variant === "outline" &&
          "border border-neutral-800 bg-neutral-950/60 text-white hover:border-white hover:text-black",
        variant === "solid" &&
          "border border-white bg-white text-black hover:border-white hover:text-white",
        variant === "text" &&
          "text-neutral-400 hover:text-white",
        className
      )}
      {...props}
    >
      {/* Directional fill sweep */}
      {variant === "outline" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 translate-y-full bg-white transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 motion-reduce:transition-none"
        />
      )}
      {variant === "solid" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 translate-y-full bg-[#050505] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 motion-reduce:transition-none"
        />
      )}

      {/* Subtle architectural corner ticks on boxed variants */}
      {isBoxed && (
        <>
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute top-0 left-0 z-20 h-1.5 w-1.5 border-t border-l transition-colors duration-300",
              variant === "outline"
                ? "border-white/40 group-hover:border-black/40"
                : "border-black/30 group-hover:border-white/50"
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute right-0 bottom-0 z-20 h-1.5 w-1.5 border-r border-b transition-colors duration-300",
              variant === "outline"
                ? "border-white/40 group-hover:border-black/40"
                : "border-black/30 group-hover:border-white/50"
            )}
          />
        </>
      )}

      {/* Text variant precision underline sweep */}
      {variant === "text" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
        />
      )}

      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}
