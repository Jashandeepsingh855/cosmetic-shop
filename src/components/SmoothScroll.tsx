"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    const handleScrollLock = (e: Event) => {
      const locked = (e as CustomEvent<boolean>).detail;
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);
    window.addEventListener("riddhi-scroll-lock", handleScrollLock);

    return () => {
      window.removeEventListener("riddhi-scroll-lock", handleScrollLock);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
