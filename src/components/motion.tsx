"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Blob } from "@/components/blob";
import { Mandala } from "@/components/mandala";

function motionOk() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HeroMandala() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !motionOk()) return;
    const section = node.closest("section") ?? node;
    let px = 0;
    let py = 0;
    let cx = 0;
    let cy = 0;
    let scroll = 0;
    let frame = 0;

    const onPointer = (event: PointerEvent) => {
      const box = section.getBoundingClientRect();
      px = ((event.clientX - box.left) / box.width - 0.5) * 18;
      py = ((event.clientY - box.top) / box.height - 0.5) * 14;
    };
    const onLeave = () => {
      px = 0;
      py = 0;
    };
    const onScroll = () => {
      scroll = window.scrollY;
    };
    const loop = () => {
      cx += (px - cx) * 0.08;
      cy += (py - cy) * 0.08;
      node.style.transform = `translate3d(${cx}px, ${cy + scroll * 0.04}px, 0) rotate(${scroll * 0.035}deg)`;
      frame = requestAnimationFrame(loop);
    };

    section.addEventListener("pointermove", onPointer);
    section.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onPointer);
      section.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="will-change-transform">
      <div className="drift">
        <div className="rounded-full bg-[var(--surface)] p-4 shadow-[0_10px_30px_rgba(196,123,107,0.12)]">
          <Mandala variant="fill" className="h-24 w-24 text-[var(--mandala)]" />
        </div>
      </div>
    </div>
  );
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!motionOk()) {
      node.classList.add("is-in");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.classList.add("is-in");
          observer.disconnect();
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

const shapes = [
  { speed: "0.12", className: "top-[6%] -left-20 h-64 w-64 text-[var(--blush)] md:h-80 md:w-80" },
  { speed: "-0.08", className: "top-[24%] -right-16 h-56 w-56 text-[var(--mist)] md:h-72 md:w-72" },
  { speed: "0.15", className: "top-[48%] -left-24 h-52 w-52 text-[var(--leaf)]" },
  { speed: "-0.1", className: "top-[70%] -right-20 h-60 w-60 text-[var(--butter)]" },
  { speed: "0.09", className: "top-[88%] left-[8%] h-40 w-40 text-[var(--blush)]" },
];

export function ParallaxShapes() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !motionOk()) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        root.querySelectorAll<HTMLElement>("[data-speed]").forEach((shape) => {
          const speed = Number(shape.dataset.speed);
          shape.style.transform = `translate3d(0, ${y * speed}px, 0)`;
        });
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {shapes.map((shape) => (
        <div key={shape.className} data-speed={shape.speed} className={`absolute ${shape.className}`}>
          <Blob className="h-full w-full" />
        </div>
      ))}
    </div>
  );
}

export function SoftCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || !motionOk()) return;
    const node = ref.current;
    document.documentElement.classList.add("soft-cursor");
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
    };
    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      if (node) node.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove);
    frame = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove("soft-cursor");
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div ref={ref} className="soft-cursor-dot" aria-hidden="true" />;
}
