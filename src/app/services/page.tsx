import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore the full range of architectural and interior design services offered by Vastukruti Architects.",
};

const services = [
  {
    title: "Interior Design",
    subtitle: "The art of the detail",
    desc: "For spaces that need thoughtful transformation, our interior design and styling service brings cohesion and beauty through furniture curation, bespoke joinery, colour consultation, and tactile material harmony.",
    features: ["Colour Consultation", "Furniture Selection", "Art & Accessory Curation", "Soft Furnishings", "Bespoke Joinery", "Space Planning"],
    img: "/sevices%20page%20photos/Interior%20design.jfif",
    imgAlt: "Interior design and styling",
  },
  {
    title: "Architectural Design",
    subtitle: "Buildings that endure",
    desc: "Our architectural services cover everything from initial feasibility to final completion — including structural coordination, regulatory approvals, and project management throughout the build.",
    features: ["Feasibility Studies", "Architectural Drawings", "Structural Coordination", "Regulatory Approvals", "Contractor Management", "Quality Assurance"],
    img: "/sevices%20page%20photos/Architectural%20Design.jfif",
    imgAlt: "Architectural design",
  },
  {
    title: "Commercial Spaces",
    subtitle: "Spaces that mean business",
    desc: "We design workplaces, retail environments, and hospitality spaces that drive results. Our commercial projects balance brand identity, operational efficiency, and the human experience of the space.",
    features: ["Brand Alignment", "Workflow Optimisation", "Ergonomic Planning", "Lighting Design", "Signage & Wayfinding", "Phased Implementation"],
    img: "/sevices%20page%20photos/Commercial%20Spaces.jfif",
    imgAlt: "Commercial architecture",
  },
];

export default function ServicesPage() {
  return (
    <>
      <main className="min-h-screen bg-white dark:bg-gray-950 pt-20">
        {/* Banner */}
        <div className="bg-plum-950 py-20 text-center relative overflow-hidden">
          {/* subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: "linear-gradient(#ffffff 1px,transparent 1px),linear-gradient(90deg,#ffffff 1px,transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-terracotta-900/20 via-transparent to-transparent pointer-events-none" />
          <div className="relative z-10 max-w-lg mx-auto px-4">
            <p className="text-xs uppercase tracking-[0.3em] text-terracotta-400 font-semibold mb-3">What We Offer</p>
            <h1 className="font-heading text-4xl md:text-6xl font-normal text-white">Our Services</h1>
            <p className="text-gray-300 mt-4 text-sm leading-relaxed font-light">
              From concept sketches to completed spaces, we offer a full range of architectural and interior design services.
            </p>
          </div>
        </div>

        {/* Services list */}
        <div className="max-w-6xl mx-auto px-6 py-20 space-y-24">
          {services.map((s, i) => (
            <div key={s.title} className={`grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "md:grid-flow-col-dense" : ""}`}>
              <div className={i % 2 === 1 ? "md:col-start-2" : ""}>
                <p className="text-xs uppercase tracking-[0.3em] text-terracotta-600 dark:text-terracotta-400 font-semibold mb-2">{s.subtitle}</p>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-[40px] font-normal text-plum-950 dark:text-stone-100 mb-5 leading-tight">{s.title}</h2>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">{s.desc}</p>
                <ul className="grid grid-cols-2 gap-2 mb-8">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-plum-900/80 dark:text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-terracotta-600 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="inline-flex items-center gap-2 bg-terracotta-600 hover:bg-terracotta-700 text-white font-semibold py-3 px-6 rounded-full transition-all hover:scale-105 shadow-md shadow-terracotta-600/20 active:scale-95">
                  Get a Quote
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
              <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-md ${i % 2 === 1 ? "md:col-start-1" : ""}`}>
                <Image src={s.img} alt={s.imgAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-plum-950 py-20 px-6 text-center relative overflow-hidden">
          {/* subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: "linear-gradient(#ffffff 1px,transparent 1px),linear-gradient(90deg,#ffffff 1px,transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          <div className="relative z-10 max-w-md mx-auto">
            <h2 className="font-heading text-3xl md:text-5xl font-normal text-white mb-4">Not sure where to start?</h2>
            <p className="text-gray-300 mb-8 font-light">Every project starts with a conversation. Get in touch and we will help you figure out what you need.</p>
            <Link href="/contact" className="inline-block bg-terracotta-600 hover:bg-terracotta-700 text-white font-semibold py-4 px-8 rounded-full transition-all hover:scale-105 shadow-lg shadow-terracotta-900/30 active:scale-95">
              Start a Conversation
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}