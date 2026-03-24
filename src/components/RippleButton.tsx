"use client";

import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";
import { useRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
};

export default function RippleButton({
  variant = "primary",
  className,
  children,
  onClick,
  disabled,
  ...props
}: Props) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const base =
    "relative inline-flex items-center justify-center overflow-hidden rounded-full px-6 py-3 text-sm tracking-wide transition-colors duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

  const styles: Record<Variant, string> = {
    primary:
      "bg-sand text-ink shadow-soft hover:bg-white active:bg-sand/90",
    outline:
      "border border-white/14 bg-white/[0.03] text-sand shadow-glow hover:bg-white/[0.06] active:bg-white/[0.04]"
  };

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (disabled) return;

    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const existing = button.getElementsByClassName("ripple");
    while (existing.length > 0) existing[0]?.remove();

    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    button.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 720);
  }

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      disabled={disabled}
      className={cn(base, styles[variant], disabled && "opacity-60", className)}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}