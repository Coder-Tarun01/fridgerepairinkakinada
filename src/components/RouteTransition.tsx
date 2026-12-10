"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    el.classList.remove("route-smooth-enter");
    void el.offsetWidth;
    el.classList.add("route-smooth-enter");
  }, [pathname]);

  return <div ref={containerRef}>{children}</div>;
}
