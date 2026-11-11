"use client";

import { useInView } from "@/lib/useInView";

const steps = [
  {
    number: "01",
    title: "Discovery",
    desc: "We start by listening. A deep consultation to understand your vision, lifestyle, needs, and aesthetic preferences.",
  },
  {
    number: "02",
    title: "Concept Design",
    desc: "Our team translates your brief into sketches, mood boards, and spatial plans — exploring ideas before committing to a direction.",
  },
  {
    number: "03",
    title: "Design Development",
    desc: "Selected concepts are refined into detailed drawings, 3D visualisations, and material specifications.",
  },
  {
    number: "04",
    title: "Execution",
    desc: "We oversee every phase of construction and fit-out, ensuring craftsmanship matches the design intent, on time and on budget.",
  },
];

const STEP_GAP = 450; // ms between each step appearing

export default function ProcessSection() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);

  return (
    <section className="py-24 px-6 bg-plum-950 relative overflow-hidden">
      {/* subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "linear-gradient(#ffffff 1px,transparent 1px),linear-gradient(90deg,#ffffff 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-terracotta-400 font-semibold mb-3">How We Work</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Our Process</h2>
        </div>

        <div ref={ref} className="grid gap-0 md:grid-cols-4 relative">
          {/* connector line: faint base + a bright line that draws itself left to right */}
          <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-white/10" />
          <div
            className={`hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px origin-left bg-gradient-to-r from-terracotta-600/30 via-terracotta-500 to-terracotta-600/30 transition-transform duration-[2000ms] ease-out ${
              inView ? "scale-x-100" : "scale-x-0"
            }`}
          />

          {steps.map((s, i) => {
            const delay = `${i * STEP_GAP}ms`;
            const textDelay = `${i * STEP_GAP + 250}ms`;
            return (
              <div key={s.number} className="group flex flex-col items-center text-center p-6 relative">
                {/* number circle pops in */}
                <div
                  className={`w-20 h-20 rounded-full bg-terracotta-600/20 border border-terracotta-500/50 flex items-center justify-center mb-6 relative z-10 shadow-lg shadow-terracotta-950/50 transition-all duration-700 ease-out group-hover:bg-terracotta-600 group-hover:scale-110 ${
                    inView ? "opacity-100 scale-100" : "opacity-0 scale-50"
                  }`}
                  style={{ transitionDelay: inView ? delay : "0ms" }}
                >
                  <span className="text-terracotta-400 group-hover:text-white font-bold text-lg tracking-wider transition-colors duration-300">
                    {s.number}
                  </span>
                  {/* one soft ripple when the step appears */}
                  {inView && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-terracotta-400/60 animate-ping"
                      style={{
                        animationDelay: delay,
                        animationIterationCount: 2,
                        animationFillMode: "backwards",
                      }}
                    />
                  )}
                </div>

                {/* text fades up after its circle */}
                <div
                  className={`transition-all duration-700 ease-out ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                  style={{ transitionDelay: inView ? textDelay : "0ms" }}
                >
                  <h3 className="text-white font-bold text-lg mb-3">{s.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
