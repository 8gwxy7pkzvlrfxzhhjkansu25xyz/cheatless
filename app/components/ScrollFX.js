"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Two small effects, both optional:
//  1. Elements with class "sr" fade in once as they scroll into view.
//  2. Elements with class "spot" get a soft glow that follows the cursor.
export default function ScrollFX() {
  const pathname = usePathname();

  useEffect(() => {
    const items = Array.from(document.querySelectorAll(".sr"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
    // Safety net: never leave content hidden.
    const t = setTimeout(() => items.forEach((el) => el.classList.add("is-in")), 6000);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, [pathname]);

  useEffect(() => {
    function move(e) {
      const el = e.target.closest && e.target.closest(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    }
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);

  return null;
}
