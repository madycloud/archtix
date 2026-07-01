import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useScroll, useMotionValueEvent } from "framer-motion";
import { toast } from "sonner";
import SceneCanvas from "@/components/three/SceneCanvas";

const SERVICES = [
  "Planning",
  "Interior Design",
  "Construction",
  "3D Walkthrough",
  "ACP Design",
  "Turnkey Project",
];

export default function Home() {
  const containerRef = useRef(null);
  const progressRef = useRef(0);
  const progressMV = useMotionValue(0);
  const [sceneIndex, setSceneIndex] = useState(0);

  // Use framer-motion's document-level scroll (handles nested scrolling containers correctly)
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const el = containerRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const p = total > 0 ? Math.min(Math.max(y / total, 0), 1) : 0;
    progressRef.current = p;
    progressMV.set(p);
    setSceneIndex(p < 0.33 ? 0 : p < 0.66 ? 1 : 2);
  });

  // Also listen to plain scroll on multiple sources — Emergent preview iframe sometimes scrolls documentElement instead
  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(Math.max(y / total, 0), 1) : 0;
      progressRef.current = p;
      progressMV.set(p);
      setSceneIndex(p < 0.33 ? 0 : p < 0.66 ? 1 : 2);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener("scroll", onScroll, { capture: true });
      document.removeEventListener("scroll", onScroll, { capture: true });
    };
  }, [progressMV]);

  const s1Opacity = useTransform(progressMV, [0, 0.22, 0.30], [1, 1, 0]);
  const s2Opacity = useTransform(progressMV, [0.28, 0.42, 0.60, 0.68], [0, 1, 1, 0]);
  const s3Opacity = useTransform(progressMV, [0.66, 0.78, 1], [0, 1, 1]);

  const handleContact = () => {
    toast("Message initiated — we will be in touch shortly.", {
      description: "contact@archtix.archi",
      duration: 4200,
    });
  };

  const scrollToSection = (fraction) => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: total * fraction + el.offsetTop, behavior: "smooth" });
  };

  return (
    <div ref={containerRef} className="relative w-full h-[420vh] bg-[#F7F7F5] overflow-x-clip" data-testid="home-root">
      {/* Sticky viewport that holds the canvas + overlays */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* 3D CANVAS */}
        <div className="absolute inset-0 z-0">
          <SceneCanvas progressRef={progressRef} />
        </div>

        {/* Hairline frame */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <div className="absolute top-6 left-6 right-6 h-px bg-neutral-900/15" />
          <div className="absolute bottom-6 left-6 right-6 h-px bg-neutral-900/15" />
          <div className="absolute top-6 bottom-6 left-6 w-px bg-neutral-900/15" />
          <div className="absolute top-6 bottom-6 right-6 w-px bg-neutral-900/15" />
        </div>

        {/* HEADER / NAV */}
        <header className="absolute top-0 left-0 right-0 z-30 flex items-start justify-between px-8 lg:px-14 pt-10 pointer-events-none">
          <div className="flex items-start gap-3 pointer-events-auto" data-testid="brand-mark">
            <div className="w-9 h-9 border border-neutral-900 flex items-center justify-center">
              <span className="font-editorial text-[15px] leading-none tracking-tight text-neutral-900">
                A<span className="italic">x</span>
              </span>
            </div>
            <div className="mt-0.5">
              <div className="font-editorial text-[15px] leading-none tracking-tight text-neutral-900">
                ArchtiX
              </div>
              <div className="font-mono text-[9px] uppercase tracking-[0.24em] text-neutral-500 mt-1">
                Architecture · Interiors
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 pointer-events-auto font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-700">
            <button className="link-under" onClick={() => scrollToSection(0)} data-testid="nav-studio">Studio</button>
            <button className="link-under" onClick={() => scrollToSection(0.4)} data-testid="nav-practice">Practice</button>
            <button className="link-under" onClick={() => scrollToSection(0.8)} data-testid="nav-contact">Contact</button>
          </nav>

          <div className="hidden md:block font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-700 pointer-events-auto text-right">
            <div>Est. Gokak</div>
            <div className="text-neutral-500 mt-1 tabular">MMXXV · 15.1668°N 74.8290°E</div>
          </div>
        </header>

        {/* SCENE INDEX / PROGRESS RAIL */}
        <div className="absolute left-8 lg:left-14 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-center gap-4 pointer-events-none">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <span
                className={`font-mono text-[10px] tabular ${
                  sceneIndex === i ? "text-neutral-900" : "text-neutral-400"
                }`}
              >
                0{i + 1}
              </span>
              <span
                className={`block h-px transition-all duration-500 ${
                  sceneIndex === i ? "w-10 bg-neutral-900" : "w-4 bg-neutral-400"
                }`}
              />
            </div>
          ))}
        </div>

        {/* SCENE 1 OVERLAY */}
        <motion.section
          style={{ opacity: s1Opacity }}
          className="absolute inset-0 z-20 pointer-events-none px-8 lg:px-14 flex flex-col justify-end pb-24"
        >
          <div className="max-w-[62%] md:max-w-[52%]">
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-neutral-500 mb-6" data-testid="scene1-eyebrow">
              <span>Vol. 01 — The Practice</span>
            </div>
            <h1
              className="font-editorial text-neutral-900 leading-[0.92] tracking-[-0.02em]"
              style={{ fontSize: "clamp(44px, 7.6vw, 128px)", fontWeight: 400 }}
              data-testid="hero-main-title"
            >
              Building the
              <br />
              <span className="italic font-light">quiet houses</span>
              <br />
              of tomorrow.
            </h1>
            <p className="mt-8 max-w-md text-[13px] leading-relaxed text-neutral-600 font-light" data-testid="hero-subtitle">
              ArchtiX is a boutique architecture &amp; interior practice founded in Gokak. We compose
              spaces of restraint — measured, material, and made to be lived in slowly.
            </p>
          </div>

          <div className="mt-14 flex items-end justify-between gap-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-700" data-testid="founder-credits">
              <div className="text-neutral-400 mb-1">Founding Partners</div>
              <div>Ar. Akshay Varadai <span className="dot mx-2 opacity-40" /> Er. Ashish Varadai</div>
            </div>
            <div className="hidden md:flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
              <span className="tabular">Scroll</span>
              <span className="block w-10 h-px bg-neutral-500" />
            </div>
          </div>
        </motion.section>

        {/* SCENE 2 OVERLAY */}
        <motion.section
          style={{ opacity: s2Opacity }}
          className="absolute inset-0 z-20 pointer-events-none px-8 lg:px-14 flex flex-col justify-between py-24"
        >
          <div className="max-w-lg">
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-neutral-500 mb-6">
              Vol. 02 — Interiors
            </div>
            <h2
              className="font-editorial text-neutral-900 leading-[1.0] tracking-[-0.01em]"
              style={{ fontSize: "clamp(32px, 4.6vw, 72px)", fontWeight: 400 }}
            >
              Rooms that
              <br />
              <span className="italic">remember</span> you.
            </h2>
            <p className="mt-6 text-[13px] leading-relaxed text-neutral-600 font-light max-w-sm">
              Tap the markers in the scene to inspect materials, finishes and provenance —
              a small window into how we detail every room.
            </p>
          </div>

          {/* Services marginalia (right column) */}
          <div className="self-end max-w-[280px] w-full" data-testid="services-list">
            <div className="rule-h mb-4" />
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 mb-3">
              Disciplines
            </div>
            <ul className="grid grid-cols-1 gap-y-2.5">
              {SERVICES.map((s, i) => (
                <li key={s} className="flex items-baseline justify-between gap-3 text-neutral-900">
                  <span className="font-mono text-[10px] tabular text-neutral-500">
                    0{i + 1}
                  </span>
                  <span className="font-editorial text-[16px] leading-none tracking-tight flex-1 ml-3">
                    {s}
                  </span>
                  <span className="h-px w-4 bg-neutral-300" />
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* SCENE 3 OVERLAY — Contact & closure */}
        <motion.section
          style={{ opacity: s3Opacity }}
          className="absolute inset-0 z-20 px-8 lg:px-14 flex flex-col justify-between py-24 pointer-events-none"
        >
          <div className="max-w-2xl">
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-neutral-500 mb-6">
              Vol. 03 — Correspondence
            </div>
            <h2
              className="font-editorial text-neutral-900 leading-[0.98] tracking-[-0.02em]"
              style={{ fontSize: "clamp(40px, 6vw, 96px)", fontWeight: 400 }}
            >
              Let us draw
              <br />
              <span className="italic">your first line.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 mb-3">
                Studio
              </div>
              <div className="text-[13px] leading-relaxed text-neutral-800 font-light" data-testid="studio-address">
                Varadai Complex,<br />
                Vivekanand Nagar, A1 Cross,<br />
                Gokak — 591307
              </div>
            </div>
            <div className="md:col-span-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 mb-3">
                Correspondence
              </div>
              <a
                href="mailto:contact@archtix.archi"
                className="pointer-events-auto link-under font-editorial text-[22px] tracking-tight text-neutral-900"
                data-testid="contact-email"
              >
                contact@archtix.archi
              </a>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <button
                type="button"
                onClick={handleContact}
                className="pointer-events-auto group relative overflow-hidden border border-neutral-900 px-8 py-4 font-mono text-[10px] uppercase tracking-[0.28em] text-neutral-900 hover:text-[#F7F7F5] transition-colors duration-500"
                data-testid="contact-cta-button"
              >
                <span className="absolute inset-0 bg-neutral-900 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)]" />
                <span className="relative">Begin an enquiry ↗</span>
              </button>
            </div>
          </div>
        </motion.section>

        {/* Footer strip inside sticky (visible always at bottom) */}
        <div className="absolute bottom-9 left-8 right-8 lg:left-14 lg:right-14 z-30 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-neutral-500 pointer-events-none">
          <div>© MMXXV ArchtiX Studio</div>
          <div className="tabular hidden sm:block">
            Sequence <span className="text-neutral-900">{String(sceneIndex + 1).padStart(2, "0")}</span> / 03
          </div>
          <div className="hidden md:block">
            Kar · IN
          </div>
        </div>
      </div>

      {/* Silent marquee band that lives OUTSIDE the sticky (as a break between virtual scroll segments) */}
      {/* Intentionally omitted to keep first-look focused on the hero */}
    </div>
  );
}
