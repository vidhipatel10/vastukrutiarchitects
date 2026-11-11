"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { CSSProperties, MouseEvent as ReactMouseEvent } from "react";
import { useInView } from "@/lib/useInView";

const HEADING = "Looking to elevate the aesthetic of your space?";

// Outlined big text (stroke follows the text colour, so it works in light + dark mode)
const outline: CSSProperties = {
  WebkitTextStroke: "1.5px currentColor",
  WebkitTextFillColor: "transparent",
};
const solid: CSSProperties = { WebkitTextStroke: "0", WebkitTextFillColor: "currentColor" };

function MarqueeUnit({ text }: { text: string }) {
  return (
    <span className="inline-block pr-10">
      <span style={outline}>{text}</span>
      <span className="text-terracotta-500 px-8" style={solid}>
        &bull;
      </span>
    </span>
  );
}

export default function ContactCTA() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);

  const sectionRef = useRef<HTMLElement>(null);
  const row1 = useRef<HTMLDivElement>(null);
  const row2 = useRef<HTMLDivElement>(null);

  // Big text rows: drift sideways, speed up when you scroll fast
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = sectionRef.current;
    if (reduce || !section) return;

    let running = false;
    let raf = 0;
    let x1 = 0;
    let x2 = 0;
    let vel = 0;
    let lastY = window.scrollY;

    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
    });
    io.observe(section);

    const onScroll = () => {
      vel += window.scrollY - lastY;
      lastY = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const loop = () => {
      if (running && row1.current && row2.current) {
        const speed = 0.7 + Math.min(Math.abs(vel) * 0.3, 30);
        vel *= 0.9;
        const w1 = row1.current.scrollWidth / 2;
        const w2 = row2.current.scrollWidth / 2;
        x1 = (x1 + speed) % w1;
        x2 = (x2 + speed) % w2;
        row1.current.style.transform = `translate3d(${-x1}px,0,0)`;
        row2.current.style.transform = `translate3d(${x2 - w2}px,0,0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Magnetic button
  const magnet = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.translate = `${dx * 0.3}px ${dy * 0.4}px`;
  };
  const unmagnet = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.translate = "";
  };

  const words = HEADING.split(" ");
  // two copies per half, so the loop is seamless even on very wide screens
  const unit1 = "Let’s create something timeless";
  const unit2 = "Architecture & Interiors";

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#FAF8F5] dark:bg-plum-950/70 border-y border-black/10 dark:border-white/10 transition-colors duration-300 overflow-hidden"
    >
      {/* Moving big text */}
      <div
        aria-hidden="true"
        className="select-none pt-10 sm:pt-14 text-plum-950/35 dark:text-stone-100/30 font-heading font-bold text-5xl sm:text-7xl lg:text-8xl leading-[1.15] whitespace-nowrap"
      >
        <div ref={row1} className="inline-block will-change-transform">
          <MarqueeUnit text={unit1} />
          <MarqueeUnit text={unit1} />
          <MarqueeUnit text={unit1} />
          <MarqueeUnit text={unit1} />
        </div>
        <div ref={row2} className="block will-change-transform" style={{ width: "max-content" }}>
          <MarqueeUnit text={unit2} />
          <MarqueeUnit text={unit2} />
          <MarqueeUnit text={unit2} />
          <MarqueeUnit text={unit2} />
          <MarqueeUnit text={unit2} />
          <MarqueeUnit text={unit2} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-20 md:py-24 lg:py-28">
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Heading & Inquiry Copy */}
          <div className="md:col-span-8 lg:col-span-8 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-light leading-[1.2] tracking-tight text-plum-950 dark:text-stone-100">
              {/* each word rises out of a mask */}
              {words.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden align-bottom py-[0.08em] -my-[0.08em]">
                  <span
                    className={`inline-block transition-transform duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                      inView ? "translate-y-0" : "translate-y-[115%]"
                    }`}
                    style={{ transitionDelay: inView ? `${i * 90}ms` : "0ms" }}
                  >
                    {w}
                    {i < words.length - 1 ? "\u00A0" : ""}
                  </span>
                </span>
              ))}
            </h2>
            <p
              className={`text-sm sm:text-base md:text-[17px] text-neutral-600 dark:text-neutral-300 font-light leading-relaxed max-w-2xl transition-all duration-1000 delay-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Have a question for us? Let&apos;s talk. For all project inquiries, please email{" "}
              <a
                href="mailto:vastukruti24@gmail.com"
                className="font-normal text-plum-950 dark:text-stone-100 underline underline-offset-4 decoration-terracotta-500/70 hover:decoration-terracotta-600 hover:text-terracotta-600 dark:hover:text-terracotta-400 transition-colors"
              >
                vastukruti24@gmail.com
              </a>
            </p>
          </div>

          {/* Right Column: Magnetic outline button */}
          <div
            className={`md:col-span-4 lg:col-span-4 flex items-center md:justify-end transition-all duration-1000 delay-[900ms] ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <Link
              href="/contact"
              onMouseMove={magnet}
              onMouseLeave={unmagnet}
              className="inline-flex items-center justify-center px-8 sm:px-10 py-4 sm:py-4.5 border border-plum-950/90 dark:border-stone-200/90 text-plum-950 dark:text-stone-100 text-xs sm:text-sm font-medium tracking-[0.25em] uppercase transition-all duration-300 hover:bg-plum-950 hover:text-white dark:hover:bg-stone-100 dark:hover:text-plum-950 active:scale-98 group"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
