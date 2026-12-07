"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowRight } from "lucide-react";
import clsx from "clsx";
import { useRef, type ReactNode, type PointerEvent } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  size?: "sm" | "md" | "lg";
  arrow?: boolean;
  external?: boolean;
  className?: string;
  disabled?: boolean;
  "aria-label"?: string;
};

const sizes = { sm: "h-10 px-5 text-sm", md: "h-12 px-6 text-[15px]", lg: "h-14 px-8 text-base" };

/** Button with a magnetic pull toward the pointer and a springy press. */
export function Button({ children, href, onClick, variant = "primary", size = "md", arrow, external, className, disabled, ...rest }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const leave = () => { x.set(0); y.set(0); };

  const cls = clsx(
    "group relative inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-300",
    sizes[size],
    variant === "primary"
      ? "bg-lime text-lime-ink hover:bg-[#d4ff74]"
      : "hairline bg-white/[0.04] text-white hover:bg-white/[0.09]",
    disabled && "pointer-events-none opacity-60",
    className,
  );
  const inner = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
      {arrow && <ArrowRight aria-hidden size={18} className="transition-transform duration-300 ease-[var(--ease-spring)] group-hover:translate-x-1" />}
    </>
  );
  const motionProps = {
    style: { x: sx, y: sy },
    whileTap: { scale: 0.95 },
    transition: { type: "spring" as const, stiffness: 400, damping: 22 },
    onPointerMove: move,
    onPointerLeave: leave,
    className: cls,
    "aria-label": rest["aria-label"],
  };

  if (href) {
    return (
      <motion.a
        {...motionProps}
        ref={(n: HTMLAnchorElement | null) => { ref.current = n; }}
        href={href}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </motion.a>
    );
  }
  return (
    <motion.button
      {...motionProps}
      ref={(n: HTMLButtonElement | null) => { ref.current = n; }}
      type="button"
      onClick={onClick}
      disabled={disabled}
    >
      {inner}
    </motion.button>
  );
}
