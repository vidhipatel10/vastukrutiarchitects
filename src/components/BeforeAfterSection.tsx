"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from "react";
import { useInView } from "@/lib/useInView";

/**
 * ✏️ EDIT THIS LIST — one entry per before/after project.
 * Put the photos in:  public/before-after/
 * (a file at public/before-after/project-1-before.jpg is used as "/before-after/project-1-before.jpg")
 *
 * Tip: use two photos taken from the SAME angle and with the SAME size (for example 1600 x 900),
 * so the slider lines up perfectly.
 */
const PAIRS = [
  {
    title: "Project One",
    location: "", // optional, e.g. "Solapur"
    before: "/projects/Before.png",
    after: "/projects/After.jpeg",
  },
  // Add more projects like this (remove the // at the start of each line):
  // {
  //   title: "Project Two",
  //   location: "",
  //   before: "/before-after/project-2-before.jpg",
  //   after: "/before-after/project-2-after.jpg",
  // },
];

export default function BeforeAfterSection() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const [index, setIndex] = useState(0);
  const [pos, setPos] = useState(50); // position of the line, in %
  const [touched, setTouched] = useState(false);

  const boxRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const touchedRef = useRef(false);

  const pair = PAIRS[index];

  const setFromX = useCallback((clientX: number) => {
    const el = boxRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const v = ((clientX - r.left) / r.width) * 100;
    setPos(Math.min(98, Math.max(2, v)));
  }, []);

  const markTouched = () => {
    touchedRef.current = true;
    setTouched(true);
  };

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    markTouched();
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromX(e.clientX);
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragging.current) setFromX(e.clientX);
  };
  const onUp = () => {
    dragging.current = false;
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = 5;
    if (e.key === "ArrowLeft") setPos((p) => Math.max(2, p - step));
    else if (e.key === "ArrowRight") setPos((p) => Math.min(98, p + step));
    else if (e.key === "Home") setPos(2);
    else if (e.key === "End") setPos(98);
    else return;
    markTouched();
    e.preventDefault();
  };

  // One automatic "demo" sweep when the slider first scrolls into view
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const t0 = performance.now();
    const DURATION = 2600;

    const frame = (t: number) => {
      if (touchedRef.current) return; // the visitor took over
      const k = (t - t0) / DURATION;
      if (k >= 1) {
        setPos(50);
        return;
      }
      setPos(50 + 38 * Math.sin(k * Math.PI * 2) * (1 - k * 0.4));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  const selectPair = (i: number) => {
    setIndex(i);
    setPos(50);
  };

  return (
    <section className="py-24 px-6 bg-white dark:bg-gray-950 overflow-hidden">
      <div ref={ref} className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <div
          className={`transition-all duration-1000 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-terracotta-600 dark:text-terracotta-400 font-semibold mb-3">
            Transformations
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-plum-900 dark:text-white leading-tight">
            From Bare Shell to{" "}
            <span className="italic font-light text-terracotta-600 dark:text-terracotta-400">
              Beautiful Home
            </span>
          </h2>
          <p className="mt-4 mb-10 text-gray-600 dark:text-gray-400 font-light">
            Drag the line to compare
          </p>
        </div>

        {/* Slider */}
        <div
          className={`transition-all duration-1000 ease-out delay-200 ${
            inView ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"
          }`}
        >
          <div
            ref={boxRef}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-gray-100 dark:bg-gray-900 border border-plum-100 dark:border-gray-800 shadow-2xl shadow-plum-950/20 cursor-ew-resize select-none"
            style={{ touchAction: "pan-y" }}
          >
            {/* AFTER (bottom layer) */}
            <Image
              key={`after-${pair.after}`}
              src={pair.after}
              alt={`${pair.title} – after`}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              draggable={false}
              className="object-cover pointer-events-none"
            />

            {/* BEFORE (top layer, revealed from the left up to the line) */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <Image
                key={`before-${pair.before}`}
                src={pair.before}
                alt={`${pair.title} – before`}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                draggable={false}
                className="object-cover pointer-events-none"
              />
            </div>

            {/* Labels */}
            <span className="absolute top-4 left-4 z-10 text-[11px] tracking-[0.25em] font-semibold text-white bg-black/50 backdrop-blur px-3 py-1.5 rounded-full">
              BEFORE
            </span>
            <span className="absolute top-4 right-4 z-10 text-[11px] tracking-[0.25em] font-semibold text-white bg-black/50 backdrop-blur px-3 py-1.5 rounded-full">
              AFTER
            </span>

            {/* Line + handle */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Compare before and after"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(pos)}
              onKeyDown={onKey}
              className="absolute top-0 bottom-0 z-20 w-0.5 -translate-x-1/2 bg-white outline-none focus-visible:ring-2 focus-visible:ring-terracotta-400"
              style={{ left: `${pos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                {/* soft ripple until the visitor uses the slider */}
                {!touched && (
                  <span className="absolute inset-0 rounded-full bg-terracotta-600/60 animate-ping" />
                )}
                <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-600 text-white shadow-lg ring-8 ring-terracotta-600/30">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Caption */}
          <p className="mt-5 text-sm text-gray-600 dark:text-gray-400">
            <span className="font-semibold text-plum-900 dark:text-white">{pair.title}</span>
            {pair.location ? <span> &bull; {pair.location}</span> : null}
          </p>

          {/* Project switcher (only shows when you have more than one pair) */}
          {PAIRS.length > 1 && (
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {PAIRS.map((p, i) => (
                <button
                  key={p.title + i}
                  onClick={() => selectPair(i)}
                  aria-label={`Show ${p.title}`}
                  className={`group relative h-16 w-24 overflow-hidden rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                    i === index
                      ? "border-terracotta-600 scale-105 shadow-lg shadow-terracotta-600/30"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={p.after} alt="" fill sizes="96px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
