"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import type { CSSProperties, MouseEvent as ReactMouseEvent } from "react";
import { Yatra_One } from "next/font/google";

// Font used only for the Devanagari part of the logo (कृती)
const yatra = Yatra_One({
  weight: "400",
  subsets: ["devanagari", "latin"],
  display: "swap",
});

const desktopHeroImages = [
  "/projects/Hero%20page%20photo%201.jpeg",
  "/projects/Hero%20page%20photo%202.jpeg",
  "/projects/Hero%20page%20photo%203.jpeg",
  "/projects/Hero%20page%20photo%204.jpeg",
];

const mobileHeroImages = [
  "/projects/mobile%20hero%20photo%201.jpeg",
  "/projects/moblile%20hero%20photo%202.jpeg",
];

// Helpers for passing CSS variables from JSX
const vi = (n: number) => ({ "--i": n } as CSSProperties);
const vd = (s: string) => ({ "--d": s } as CSSProperties);

// All new animation CSS lives here, every class starts with "vk-" so nothing leaks to other sections
const CSS = `
/* ===== Logo intro ===== */
.vk-intro{position:fixed;inset:0;z-index:100;background:#ffffff;animation:vk-introout .9s ease 2.7s forwards}
@keyframes vk-introout{to{opacity:0;visibility:hidden}}
.vk-logo{position:fixed;z-index:101;left:50%;top:50%;translate:-50% -50%;display:flex;flex-direction:column;align-items:center;color:#4c2440;
 animation:vk-tonav 1.1s cubic-bezier(.65,0,.25,1) 2.6s forwards,vk-logoout .35s ease 3.65s forwards}

/* Desktop: lands at top center (desktop navbar logo position) */
@keyframes vk-tonav{to{top:40px;left:50%;translate:-50% -50%;scale:.5;color:#fff}}

/* Mobile (< 1024px): lands at top left (mobile navbar logo position) */
@media (max-width: 1023px){
  @keyframes vk-tonav{
    to{
      top:36px;
      left:16px;
      translate:0 -50%;
      scale:.38;
      color:#fff;
      transform-origin:left center;
    }
  }
}
@media (min-width: 640px) and (max-width: 1023px){
  @keyframes vk-tonav{
    to{
      top:36px;
      left:24px;
      translate:0 -50%;
      scale:.42;
      color:#fff;
      transform-origin:left center;
    }
  }
}

@keyframes vk-logoout{to{opacity:0}}
.vk-row{display:flex;align-items:flex-end;gap:.12em;font-size:clamp(3.2rem,11vw,6.5rem);line-height:1}
.vk-letters{display:flex;font-weight:700;letter-spacing:-.02em}
.vk-letters span{display:inline-block;opacity:0;transform:translateY(40%) rotate(6deg);filter:blur(10px);
 animation:vk-letter .8s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(.2s + var(--i)*.1s)}
@keyframes vk-letter{to{opacity:1;transform:none;filter:blur(0)}}
.vk-kruti{padding:0 .06em;clip-path:inset(-70% 100% -70% -10%);animation:vk-brush 1s cubic-bezier(.6,0,.2,1) 1s forwards}
@keyframes vk-brush{to{clip-path:inset(-70% -10% -70% -10%)}}
.vk-rule{height:2px;width:0;margin-top:14px;background:#9b3038;animation:vk-rule .7s ease 1.7s forwards,vk-ruleout .4s ease 2.5s forwards}
@keyframes vk-rule{to{width:100%}}
@keyframes vk-ruleout{to{opacity:0}}
.vk-tag{margin-top:12px;font-size:clamp(.5rem,1.4vw,.8rem);letter-spacing:.35em;color:#9b3038;white-space:nowrap;opacity:0;animation:vk-tag 1s ease 1.8s forwards,vk-tagcolor 1.1s cubic-bezier(.65,0,.25,1) 2.6s forwards}
@keyframes vk-tagcolor{to{color:#fff}}
@keyframes vk-tag{from{opacity:0;letter-spacing:.7em}to{opacity:1;letter-spacing:.35em}}

/* ===== Headline reveal ===== */
.vk-mask{display:inline-block;overflow:hidden;vertical-align:bottom;padding:.12em .1em;margin:-.12em -.1em}
.vk-word{display:inline-block}
.vk-play .vk-word{transform:translateY(110%);animation:vk-up .9s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(3.5s + var(--i)*.15s)}
@keyframes vk-up{to{transform:none}}
.vk-play .vk-inspire{opacity:0;filter:blur(14px);
 animation:vk-up .9s cubic-bezier(.2,.8,.2,1) forwards,vk-sharp 1.2s ease forwards;
 animation-delay:calc(3.5s + var(--i)*.15s),4.1s}
@keyframes vk-sharp{to{opacity:1;filter:blur(0)}}

/* ===== Fade-ins ===== */
.vk-play .vk-fade{opacity:0;animation:vk-fade 1s ease forwards;animation-delay:var(--d)}
@keyframes vk-fade{to{opacity:1}}

/* ===== Scroll line ===== */
.vk-run{position:absolute;left:0;top:-50%;width:1px;height:50%;background:#fff;animation:vk-runk 1.6s ease-in-out infinite}
@keyframes vk-runk{to{top:100%}}

@media (prefers-reduced-motion: reduce){
  .vk-intro,.vk-logo{display:none}
  .vk-play .vk-word,.vk-play .vk-inspire,.vk-play .vk-fade{animation:none!important;opacity:1!important;transform:none!important;filter:none!important}
  .vk-run{animation:none}
}
`;

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  // "play" = intro running, "done" = intro finished, "skip" = already seen this session
  // If already seen in this session or prefers reduced motion, skip immediately so page loads instantaneously
  const [intro, setIntro] = useState<"play" | "done" | "skip">(() => {
    if (typeof window !== "undefined") {
      try {
        if (sessionStorage.getItem("vk-intro-seen") === "1") return "skip";
      } catch { }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "skip";
    }
    return "play";
  });

  const desktopIndex = currentIndex % desktopHeroImages.length;
  const mobileIndex = currentIndex % mobileHeroImages.length;

  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % 12);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  // Logo intro: plays once per browser session
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("vk-intro-seen") === "1";
    } catch { }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (seen || reduce) {
      setIntro("skip");
      return;
    }

    // stop scrolling while intro plays (without hiding the scrollbar, so the layout never shifts)
    const block = (e: Event) => e.preventDefault();
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    const release = () => {
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
    };
    const t = setTimeout(() => {
      release(); // give scrolling back as soon as the intro ends
      try {
        sessionStorage.setItem("vk-intro-seen", "1");
      } catch { }
      setIntro("done");
    }, 4000);

    return () => {
      clearTimeout(t);
      release();
    };
  }, []);

  // Mouse parallax on the text only (desktop with a real mouse)
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = sectionRef.current;
    if (!fine || reduce || !section) return;

    const onMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      if (contentRef.current)
        contentRef.current.style.transform = `translate3d(${x * 14}px, ${y * 14}px, 0)`;
    };
    const reset = () => {
      if (contentRef.current) contentRef.current.style.transform = "";
    };

    section.addEventListener("mousemove", onMove);
    section.addEventListener("mouseleave", reset);
    return () => {
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", reset);
    };
  }, []);

  // Magnetic buttons
  const magnet = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.translate = `${dx * 0.25}px ${dy * 0.35}px`;
  };
  const unmagnet = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.translate = "";
  };

  const playing = intro !== "skip";

  return (
    <section
      ref={sectionRef}
      className={`relative h-screen w-full flex items-center justify-center overflow-hidden ${playing ? "vk-play" : ""
        }`}
    >
      <style>{CSS}</style>

      {/* ===== Brand logo intro ===== */}
      {intro === "play" && (
        <>
          <div className="vk-intro" aria-hidden="true" />
          <div className="vk-logo" aria-label="Vastukruti Architecture & Interiors">
            {/* To use your real logo instead, replace this .vk-row block with <Image src="/logo.svg" ... /> */}
            <div className="vk-row">
              <div className="vk-letters">
                {"Vastu".split("").map((ch, i) => (
                  <span key={i} style={vi(i)}>
                    {ch}
                  </span>
                ))}
              </div>
              <div className={`vk-kruti ${yatra.className}`}>कृती</div>
            </div>
            <div className="vk-rule" />
            <div className="vk-tag">ARCHITECTURE &amp; INTERIORS</div>
          </div>
        </>
      )}

      {/* Background Images Carousel - Desktop */}
      <div className="hidden sm:block absolute inset-0 overflow-hidden">
        {desktopHeroImages.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt={`Vastukruti Architects hero ${index + 1}`}
            fill
            priority={index === 0}
            className={`object-cover object-center transition-all duration-1000 ease-in-out ${
              index === desktopIndex
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105 pointer-events-none"
            }`}
            sizes="100vw"
          />
        ))}
      </div>

      {/* Background Images Carousel - Mobile (Dedicated portrait photos) */}
      <div className="block sm:hidden absolute inset-0 overflow-hidden">
        {mobileHeroImages.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt={`Vastukruti Architects hero ${index + 1}`}
            fill
            priority={index === 0}
            className={`object-cover object-center transition-all duration-1000 ease-in-out ${
              index === mobileIndex
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105 pointer-events-none"
            }`}
            sizes="100vw"
          />
        ))}
      </div>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 z-10 pointer-events-none" />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-20 text-center px-6 max-w-4xl mx-auto transition-transform duration-300 ease-out will-change-transform"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          <span className="vk-mask">
            <span className="vk-word" style={vi(0)}>Spaces</span>
          </span>{" "}
          <span className="vk-mask">
            <span className="vk-word" style={vi(1)}>That</span>
          </span>{" "}
          <span className="vk-mask">
            <span
              className="vk-word vk-inspire text-terracotta-400 italic font-light"
              style={vi(2)}
            >
              Inspire
            </span>
          </span>
        </h1>

        <p
          className="vk-fade text-lg md:text-xl text-white/85 mb-10 max-w-2xl mx-auto leading-relaxed font-light"
          style={vd("4.5s")}
        >
          Crafting architectural masterpieces that blend timeless tradition with contemporary innovation — every detail, intentional.
        </p>

        <div
          className="vk-fade flex flex-col sm:flex-row gap-4 justify-center"
          style={vd("4.8s")}
        >
          <Link
            href="/projects"
            onMouseMove={magnet}
            onMouseLeave={unmagnet}
            className="inline-block bg-terracotta-600 hover:bg-terracotta-700 text-white font-semibold py-4 px-8 rounded-full transition-all hover:scale-105 shadow-xl shadow-terracotta-600/30 active:scale-95"
          >
            View Our Projects
          </Link>
          <Link
            href="/contact"
            onMouseMove={magnet}
            onMouseLeave={unmagnet}
            className="group relative inline-block overflow-hidden border-2 border-white/70 text-white font-medium py-4 px-8 rounded-full hover:border-terracotta-400 transition-all active:scale-95"
          >
            {/* colour floods in from the bottom on hover */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-terracotta-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"
            />
            <span className="relative z-10">Get in Touch</span>
          </Link>
        </div>
      </div>

      {/* Slide Indicators - Desktop (4 items) */}
      <div
        className="vk-fade hidden sm:flex absolute bottom-8 right-6 sm:right-10 z-20 items-center gap-2"
        style={vd("5s")}
      >
        {desktopHeroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-600 ${
              i === desktopIndex
                ? "w-7 bg-terracotta-400"
                : "w-2 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Slide Indicators - Mobile (2 items) */}
      <div
        className="vk-fade flex sm:hidden absolute bottom-8 right-6 z-20 items-center gap-2"
        style={vd("5s")}
      >
        {mobileHeroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-600 ${
              i === mobileIndex
                ? "w-7 bg-terracotta-400"
                : "w-2 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div
        className="vk-fade absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/50"
        style={vd("5.2s")}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="relative overflow-hidden w-px h-10 bg-gradient-to-b from-white/50 to-transparent">
          <span className="vk-run" />
        </div>
      </div>
    </section>
  );
}