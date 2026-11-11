"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useInView } from "@/lib/useInView";

const reviews = [
  {
    name: "Divit Shah",
    location: "SOLAPUR",
    role: "Homeowner",
    text: "Vastukruti Architects exceeded our expectations. Professional, creative, and attentive, they delivered a functional and stunning design on time and within budget. Highly recommended.",
    rating: 5,
  },
  {
    name: "Rohan Jagtap",
    location: "PUNE",
    role: "Business Owner",
    text: "A very creative, thoughtful, and patient architecture firm. Professional. Great attention to details. I can’t imagine better or more talented people to work with.",
    rating: 5,
  },
  {
    name: "Anita & Vikram Patel",
    location: "MUMBAI",
    role: "Homeowners",
    text: "They listened to every detail of our vision and brought it to life beautifully. The blend of traditional elements with modern aesthetics is exactly what we wanted. Highly recommend!",
    rating: 5,
  },
];

// Animation CSS (class names start with "vkt-" so nothing leaks to other sections)
const CSS = `
.vkt-w{display:inline-block;animation:vkt-word .6s ease both}
@keyframes vkt-word{from{opacity:0;transform:translateY(8px);filter:blur(4px)}to{opacity:1;transform:none;filter:blur(0)}}
@keyframes vkt-bar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes vkt-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.vkt-quote{animation:vkt-float 5s ease-in-out infinite}
@media (prefers-reduced-motion: reduce){
  .vkt-w,.vkt-quote{animation:none}
  .vkt-barwrap{display:none}
}
`;

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1 justify-center">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const AUTO_SLIDE_INTERVAL = 5000; // 5 seconds per slide

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [fade, setFade] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  const goToSlide = useCallback((newIndex: number) => {
    setFade(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActive(newIndex);
      setFade(true);
    }, 220);
  }, []);

  const nextSlide = useCallback(() => {
    goToSlide((active + 1) % reviews.length);
  }, [active, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((active - 1 + reviews.length) % reviews.length);
  }, [active, goToSlide]);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      goToSlide((active + 1) % reviews.length);
    }, AUTO_SLIDE_INTERVAL);

    return () => {
      clearInterval(timer);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [active, isPaused, goToSlide]);

  const r = reviews[active];
  const words = r.text.split(" ");

  return (
    <section className="py-24 px-6 bg-white dark:bg-gray-950 overflow-hidden">
      <style>{CSS}</style>

      <div ref={ref} className="max-w-4xl mx-auto text-center">
        {/* heading slides up */}
        <div
          className={`transition-all duration-1000 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-terracotta-600 dark:text-terracotta-400 font-semibold mb-3">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-plum-900 dark:text-white mb-16">
            What Our Clients Say
          </h2>
        </div>

        {/* card rises, scales and un-blurs into place */}
        <div
          className={`transition-all duration-1000 ease-out delay-200 ${
            inView ? "opacity-100 translate-y-0 scale-100 blur-0" : "opacity-0 translate-y-16 scale-95 blur-sm"
          }`}
        >
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative bg-plum-50/40 dark:bg-gray-900/80 border border-plum-100 dark:border-gray-800 rounded-3xl p-8 sm:p-10 md:p-14 pb-12 shadow-sm group"
          >
            {/* Quote mark (gently floats) */}
            <div className="vkt-quote absolute -top-6 left-10 text-8xl text-terracotta-200/60 dark:text-plum-900/60 font-serif leading-none select-none pointer-events-none">
              &ldquo;
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="absolute left-2 sm:-left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-plum-100 dark:border-gray-700 shadow-md flex items-center justify-center text-plum-900 dark:text-white hover:text-terracotta-600 dark:hover:text-terracotta-400 hover:scale-110 active:scale-95 transition-all z-20 cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="absolute right-2 sm:-right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-plum-100 dark:border-gray-700 shadow-md flex items-center justify-center text-plum-900 dark:text-white hover:text-terracotta-600 dark:hover:text-terracotta-400 hover:scale-110 active:scale-95 transition-all z-20 cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <div
              className={`relative z-10 transition-all duration-300 ease-in-out ${
                fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
              }`}
            >
              <Stars count={r.rating} />
              <blockquote className="text-xl md:text-2xl text-plum-900 dark:text-gray-200 leading-relaxed mt-6 mb-8 font-light italic min-h-[5rem] flex items-center justify-center">
                {/* words fade in one after another each time the review changes */}
                <span key={active}>
                  &ldquo;
                  {words.map((w, i) => (
                    <span key={i} className="vkt-w" style={{ animationDelay: `${i * 35}ms` }}>
                      {w}
                      {i < words.length - 1 ? "\u00A0" : ""}
                    </span>
                  ))}
                  &rdquo;
                </span>
              </blockquote>
              <div className="flex items-center gap-4 justify-center">
                <div className="w-12 h-12 rounded-full bg-terracotta-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-terracotta-600/30">
                  {r.name[0]}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-plum-900 dark:text-white">{r.name}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {r.role} &bull; {r.location}
                  </div>
                </div>
              </div>
            </div>

            {/* autoplay progress line (empty while the mouse pauses the slider) */}
            <div className="vkt-barwrap absolute left-10 right-10 bottom-5 h-0.5 bg-plum-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                key={`${active}-${isPaused}`}
                className="h-full origin-left bg-terracotta-500/70"
                style={{
                  transform: "scaleX(0)",
                  animation: isPaused
                    ? "none"
                    : `vkt-bar ${AUTO_SLIDE_INTERVAL + 220}ms linear forwards`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Dots with width and color transition */}
        <div
          className={`flex justify-center items-center gap-2.5 mt-8 transition-all duration-1000 delay-500 ${
            inView ? "opacity-100" : "opacity-0"
          }`}
        >
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                i === active
                  ? "w-8 h-2.5 bg-terracotta-600 shadow-sm shadow-terracotta-600/50"
                  : "w-2.5 h-2.5 bg-plum-200 dark:bg-gray-700 hover:bg-terracotta-400"
              }`}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
