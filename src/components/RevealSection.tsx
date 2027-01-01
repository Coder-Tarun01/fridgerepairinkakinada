"use client";

import { useEffect, useRef, useState } from "react";

interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
}

export function RevealSection({ children, className }: RevealSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [animateState, setAnimateState] = useState<"static" | "ready" | "visible">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98) {
      return;
    }

    const frame = requestAnimationFrame(() => setAnimateState("ready"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setAnimateState("visible");
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -16px 0px" }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      data-animate={animateState === "ready" ? "ready" : undefined}
      data-visible={animateState === "visible" ? "true" : undefined}
      className={className ? `reveal-section ${className}` : "reveal-section"}
    >
      {children}
    </div>
  );
}
