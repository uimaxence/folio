"use client";

import { useEffect, useRef } from "react";

/** Apparition légère au défilement. CSS + IntersectionObserver ; sans JavaScript, le contenu reste visible (voir layout). */
export function Apparait({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          el.classList.add("visible");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`apparait ${className}`}>
      {children}
    </div>
  );
}
