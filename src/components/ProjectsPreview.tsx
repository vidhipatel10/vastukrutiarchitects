"use client";

import Image from "next/image";
import Link from "next/link";
import { Project } from "@/lib/projects";
import { useState, useEffect, useRef } from "react";

interface ProjectsPreviewProps {
  initialProjects?: Project[];
}

export default function ProjectsPreview({ initialProjects }: ProjectsPreviewProps) {
  const [featured, setFeatured] = useState<Project[]>(initialProjects || []);

  // Refs / state used only for the sideways-scroll gallery
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [sectionH, setSectionH] = useState<number | null>(null);

  useEffect(() => {
    if (initialProjects) {
      setFeatured(initialProjects);
    }
  }, [initialProjects]);

  // ---- Data loading (unchanged) ----
  useEffect(() => {
    let isMounted = true;
    async function loadFeaturedProjects() {
      try {
        const res = await fetch("/api/projects?featured=true");
        if (res.ok) {
          const dbProjects = await res.json();
          if (Array.isArray(dbProjects) && isMounted) {
            let filtered = dbProjects.filter((p: any) => p.published !== false);
            // If none marked featured, fetch any published DB projects
            if (filtered.length === 0) {
              const allRes = await fetch("/api/projects");
              if (allRes.ok) {
                const allDb = await allRes.json();
                if (Array.isArray(allDb)) {
                  filtered = allDb.filter((p: any) => p.published !== false).slice(0, 6);
                }
              }
            }
            const mapped: Project[] = filtered.map((p: any) => ({
              slug: p.slug,
              src: p.coverImage,
              gallery: p.gallery && p.gallery.length > 0 ? p.gallery : [p.coverImage],
              title: p.title,
              category: p.category,
              desc: p.description,
              year: p.year,
              location: p.location,
              area: p.area,
              scope: p.scope || [],
              coverCaption: p.coverCaption || "",
              videoUrl: p.videoUrl || "",
              isFeatured: p.isFeatured,
            }));
            if (isMounted && mapped.length > 0) {
              setFeatured(mapped);
            }
          }
        }
      } catch (err) {
        console.error("Failed to fetch featured projects:", err);
      }
    }

    loadFeaturedProjects();
    return () => {
      isMounted = false;
    };
  }, []);

  // ---- Sideways gallery: vertical scroll moves the cards left/right ----
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || featured.length === 0) return;

    let raf = 0;

    // section height = how far the track must travel + one screen
    const measure = () => {
      const extra = Math.max(0, track.scrollWidth - window.innerWidth);
      const neededH = extra > 0 ? extra + window.innerHeight : null;
      setSectionH((prev) => (prev !== neededH ? neededH : prev));
      if (neededH && section) {
        section.style.height = `${neededH}px`;
      }
    };

    const update = () => {
      raf = 0;
      const extra = Math.max(0, track.scrollWidth - window.innerWidth);
      const total = (section.offsetHeight || (extra + window.innerHeight)) - window.innerHeight;
      const p =
        total > 0
          ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / total))
          : 0;

      track.style.transform = `translate3d(${-p * extra}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;

      // small parallax: each photo slides slightly inside its frame
      track.querySelectorAll<HTMLElement>("[data-par]").forEach((el) => {
        const card = el.parentElement!.getBoundingClientRect();
        const off = (card.left + card.width / 2 - window.innerWidth / 2) / window.innerWidth;
        el.style.transform = `translate3d(${off * -8}%, 0, 0) scale(1.08)`;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            measure();
            onScroll();
          })
        : null;
    if (ro && track) ro.observe(track);

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [featured.length, sectionH]);

  const viewAllArrow = (
    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );

  // No projects: simple original-style section
  if (featured.length === 0) {
    return (
      <section className="py-24 px-6 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-terracotta-600 dark:text-terracotta-400 font-semibold mb-3">
                Portfolio
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-plum-900 dark:text-white">Featured Projects</h2>
            </div>
            <Link href="/projects" className="inline-flex items-center gap-2 text-terracotta-600 dark:text-terracotta-400 hover:text-terracotta-700 font-semibold text-sm transition-colors group">
              View All Projects
              {viewAllArrow}
            </Link>
          </div>
          <div className="py-16 text-center">
            <p className="text-gray-500 dark:text-gray-400 text-base font-light">
              No featured projects available at the moment.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative bg-white dark:bg-gray-950"
      style={sectionH ? { height: sectionH } : undefined}
    >
      {/* sticky stage: stays on screen while the track slides sideways */}
      <div className="sticky top-0 h-screen flex flex-col justify-center gap-8 md:gap-10 py-10 overflow-hidden">
        <div className="w-full max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-terracotta-600 dark:text-terracotta-400 font-semibold mb-3">
                Portfolio
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-plum-900 dark:text-white">Featured Projects</h2>
            </div>
            <Link href="/projects" className="hidden md:inline-flex items-center gap-2 text-terracotta-600 dark:text-terracotta-400 hover:text-terracotta-700 font-semibold text-sm transition-colors group">
              View All Projects
              {viewAllArrow}
            </Link>
          </div>
          {/* scroll progress line */}
          <div className="h-px w-full bg-plum-100 dark:bg-gray-800">
            <div ref={barRef} className="h-px origin-left scale-x-0 bg-terracotta-600" />
          </div>
        </div>

        {/* sliding track */}
        <div
          ref={trackRef}
          className="flex w-max gap-6 md:gap-8 will-change-transform"
          style={{
            paddingLeft: "max(1.5rem, calc((100vw - 72rem) / 2 + 1.5rem))",
            paddingRight: "1.5rem",
          }}
        >
          {featured.map((p, i) => (
            <Link
              key={p.slug || i}
              href={`/projects/${p.slug}`}
              className="group relative flex-none w-[min(78vw,520px)] h-[52vh] overflow-hidden rounded-3xl bg-gray-100 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-terracotta-500/50 transition-colors"
            >
              <div data-par className="absolute -inset-[10%] will-change-transform">
                <Image
                  src={p.src}
                  alt={p.title}
                  fill
                  sizes="(max-width: 640px) 80vw, 520px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-plum-950/85 via-plum-950/20 to-transparent" />

              <span className="absolute top-5 left-5 text-xs tracking-[0.25em] text-white/80 font-semibold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="absolute top-4 right-4 w-11 h-11 rounded-full border border-white/50 text-white flex items-center justify-center group-hover:bg-terracotta-600 group-hover:border-terracotta-600 group-hover:rotate-45 transition-all duration-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H8m9 0v9" />
                </svg>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-xs text-terracotta-300 uppercase tracking-widest font-semibold">{p.category}</span>
                <h3 className="text-white font-semibold text-xl mt-1">{p.title}</h3>
                <p className="text-white/70 text-xs mt-1">{p.location}</p>
              </div>
            </Link>
          ))}

          {/* last card: link to all projects (also covers phones, where the header link is hidden) */}
          <Link
            href="/projects"
            className="group flex-none w-[min(60vw,300px)] h-[52vh] rounded-3xl border border-dashed border-terracotta-500/50 flex flex-col items-center justify-center gap-4 text-terracotta-600 dark:text-terracotta-400 hover:bg-terracotta-600 hover:text-white hover:border-terracotta-600 transition-colors duration-500"
          >
            <span className="font-heading text-2xl font-bold text-center px-6">View All Projects</span>
            <svg className="w-8 h-8 transition-transform duration-500 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
