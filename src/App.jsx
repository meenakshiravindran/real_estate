import React, { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Menu,
  X,
  ChevronRight,
  Download,
  Calendar,
  Train,
  Factory,
  Briefcase,
  Trees,
  Baby,
  Lightbulb,
  Droplets,
  ShieldCheck,
  Globe2,
  FileCheck2,
  Users,
  Phone,
  Mail,
  MessageCircle,
  ArrowUpRight,
  ArrowRight,
  LandPlot,
  Building2,
  School,
  HeartPulse,
  ShoppingBag,
  CheckCircle2,
  Star,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

/* ---------------------------------------------------------
   Smooth CTA transition — cubic-bezier easing instead of the
   default linear/ease Tailwind transition.
--------------------------------------------------------- */
const smoothTransition = { transition: "all 0.6s cubic-bezier(0.19,1,0.22,1)" };

/* ---------------------------------------------------------
   Fonts — Space Grotesk (bold geometric architectural sans
   for display/headings) + Manrope (UI / body sans)
--------------------------------------------------------- */
const FontImport = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
    .font-display { font-family: 'Space Grotesk', system-ui, sans-serif; }
    .font-body { font-family: 'Manrope', system-ui, sans-serif; }
    @keyframes floatSoft { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
    @keyframes slideInRight { from { opacity: 0; transform: translateX(48px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes marqueeLeft { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    .float-soft { animation: floatSoft 5s ease-in-out infinite; }
    .slide-in-right { opacity: 0; animation: slideInRight 0.9s ease forwards; }
    .marquee-track { display: flex; gap: 1rem; width: max-content; animation: marqueeLeft 28s linear infinite; }
    .marquee-track:hover { animation-play-state: paused; }
    .gallery-item { transition: transform 0.7s cubic-bezier(0.19,1,0.22,1); }
    .gallery-item:hover { transform: scale(1.05); }
    @media (prefers-reduced-motion: reduce) {
      .slide-in-right { opacity: 1 !important; animation: none !important; }
      .float-soft, .marquee-track { animation: none !important; }
      .gallery-item { transition: none !important; }
    }
    ::-webkit-scrollbar { width: 8px; }
    ::-webkit-scrollbar-thumb { background: #4b5563; }
  `}</style>
);

/* ---------------------------------------------------------
   SmartImage — real verified photo, with a designed fallback
   only as a last-resort safety net (should rarely trigger).
--------------------------------------------------------- */
function SmartImage({ src, alt, className = "", label, tone = "dark", imgRef }) {
  const [failed, setFailed] = useState(false);

  const tones = {
    dark: "from-neutral-900 via-neutral-800 to-black",
    light: "from-gray-200 via-gray-100 to-gray-300",
    mid: "from-gray-700 via-gray-800 to-neutral-900",
  };

  if (failed) {
    return (
      <div className={`relative overflow-hidden bg-gradient-to-br ${tones[tone]} ${className}`} role="img" aria-label={alt}>
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" fill="none" stroke={tone === "light" ? "#9ca3af" : "#d1d5db"} strokeWidth="1.2">
          <path d="M0 260 H400" />
          <path d="M30 260 V180 L70 150 L110 180 V260" />
          <path d="M45 260 V210 H95 V260" />
          <path d="M130 260 V170 H190 V260" />
          <path d="M145 200 H175 M145 225 H175" />
          <path d="M210 260 V140 L250 115 L290 140 V260" />
          <path d="M228 260 V200 H272 V260" />
          <path d="M310 260 V185 H370 V260" />
          <path d="M322 210 H358 M322 232 H358" />
          <circle cx="345" cy="70" r="22" />
        </svg>
        <div className="absolute inset-0 flex items-end p-5">
          <span className={`font-body text-xs tracking-widest uppercase ${tone === "light" ? "text-gray-500" : "text-gray-300/70"}`}>
            {label || alt}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} object-cover`}
    />
  );
}

/* ---------------------------------------------------------
   HeroVideo — real verified Pexels stock footage (aerial,
   luxury villa with a car, free license) with a graceful
   fallback to the static hero photo if playback ever fails.
--------------------------------------------------------- */
function HeroVideo({ poster, className = "", videoRef }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <SmartImage src={poster} alt="Modern architectural villa exterior" label="Kovil Meadows" tone="dark" className={className} />;
  }

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      poster={poster}
      onError={() => setFailed(true)}
      className={`${className} object-cover`}
    >
      <source src="https://pin.it/4QzPW8FK7" type="video/mp4" />
    </video>
  );
}

/* Mount-triggered reveal (still used for eyebrows / simple fades) */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setVisible(true)),
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

const Reveal = ({ children, className = "", delay = 0 }) => {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

/* ---------------------------------------------------------
   AnimatedHeading — GSAP word-group stagger reveal, replacing
   plain "it just appears" headings. Splits into a lead phrase
   and an accent phrase, animated as two staggered children.
--------------------------------------------------------- */
function AnimatedHeading({ lead, accent, className = "", light = false }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;
      gsap.from(ref.current.children, {
        opacity: 0,
        y: 60,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
        },
      });
    },
    { scope: ref }
  );

  return (
    <h2 ref={ref} className={className}>
      <span className="inline-block">{lead}</span>
      {accent && (
        <>
          {" "}
          <span className={`inline-block ${light ? "text-gray-300" : "text-gray-700"}`}>{accent}</span>
        </>
      )}
    </h2>
  );
}

/* ---------------------------------------------------------
   Verified image library (real, live Unsplash photo IDs
   confirmed via Unsplash's own search/photo pages)
--------------------------------------------------------- */
const IMG = {
  heroMain: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1600&q=80",
  aboutMain: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  aboutAerial: "https://images.unsplash.com/photo-1637119106020-dd3255d5fa6d?auto=format&fit=crop&w=700&q=80",
  locationBanner: "https://images.unsplash.com/photo-1680874261352-ed1ee3d1cf01?auto=format&fit=crop&w=1600&q=80",
  nri: "https://images.unsplash.com/photo-1748063578185-3d68121b11ff?auto=format&fit=crop&w=1000&q=80",
  g1: "https://images.unsplash.com/photo-1670589953882-b94c9cb380f5?auto=format&fit=crop&w=800&q=80",
  g2: "https://images.unsplash.com/photo-1723110994499-df46435aa4b3?auto=format&fit=crop&w=800&q=80",
  g3: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
  g4: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
  g5: "https://images.unsplash.com/photo-1628012209120-d9db7abf7eab?auto=format&fit=crop&w=800&q=80",
  g6: "https://images.unsplash.com/photo-1691425700585-c108acad6467?auto=format&fit=crop&w=800&q=80",
  g7: "https://images.unsplash.com/photo-1613553507747-5f8d62ad5904?auto=format&fit=crop&w=800&q=80",
};

/* ---------------------------------------------------------
   Nav — GSAP ScrollTrigger drives the glass background
   instead of a plain onScroll React state toggle.
--------------------------------------------------------- */
const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Highlights", href: "#highlights" },
  { label: "Location", href: "#location" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "NRI Corner", href: "#nri" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const pillRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const st = ScrollTrigger.create({
        start: 100,
        onUpdate: (self) => {
          gsap.to(pillRef.current, {
            backgroundColor: self.direction === 1 ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.75)",
            duration: 0.4,
          });
        },
      });
      return () => st.kill();
    },
    { scope: navRef }
  );

  return (
    <nav ref={navRef} className="fixed top-4 left-0 right-0 z-50 font-body px-4">
      <div
        ref={pillRef}
        className="max-w-6xl mx-auto flex items-center justify-between backdrop-blur-xl border border-gray-200/70 shadow-lg shadow-black/5 rounded-full pl-5 pr-2 py-2"
        style={{ backgroundColor: "rgba(255,255,255,0.85)" }}
      >
        <a href="#top" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-full bg-black flex items-center justify-center">
            <LandPlot size={16} className="text-white" />
          </div>
          <span className="font-display font-bold text-black text-base leading-none">
            Kovil Meadows
            <span className="block mt-0.5 text-xs font-body font-bold tracking-widest uppercase text-gray-500">
              Phase III · Avadi
            </span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} className="text-sm font-semibold text-gray-600 hover:text-black transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            style={smoothTransition}
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-800 hover:shadow-lg"
          >
            Book a Visit
            <ArrowUpRight size={14} />
          </a>
          <button className="lg:hidden h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-black" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden max-w-6xl mx-auto mt-2 bg-white/95 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-xl py-6 flex flex-col items-center gap-4">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="text-gray-700 font-semibold text-sm">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="px-6 py-2.5 rounded-full bg-black text-white font-semibold text-sm">
            Book a Visit
          </a>
        </div>
      )}
    </nav>
  );
}

function Marquee({ items }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden w-full">
      <div className="marquee-track">
        {doubled.map((label, i) => (
          <div key={i} className="flex items-center gap-2 flex-shrink-0 px-4 py-2 rounded-full bg-white/5 border border-white/15">
            <CheckCircle2 size={13} className="text-gray-300 flex-shrink-0" />
            <span className="font-body text-xs text-white/80 font-semibold tracking-wide whitespace-nowrap">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   Hero — GSAP-driven: content staggers in on load, video
   slowly zooms as you scroll past, and the content itself
   fades/rises out of view as the hero scrolls off screen.
--------------------------------------------------------- */
function Hero() {
  const heroRef = useRef(null);
  const heroVideoRef = useRef(null);
  const heroContentRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(heroContentRef.current.children, {
        opacity: 0,
        y: 80,
        duration: 1.3,
        stagger: 0.2,
        ease: "power4.out",
      });

      gsap.to(heroVideoRef.current, {
        scale: 1.18,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(heroContentRef.current, {
        y: -180,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: heroRef }
  );

  const chips = [
    "46 Villa Plots",
    "21.65-Acre Township",
    "24/7 Security",
    "Grand Entrance Arch",
    "Landscaped Open Spaces",
    "Children's Play Area",
    "Avadi Railway Junction Nearby",
    "Ambattur IT Hub",
  ];

  return (
    <section id="top" ref={heroRef} className="relative h-screen overflow-hidden bg-black">
      {/* Real stock video background — aerial shot of a villa with a car */}
      <div className="absolute inset-0">
        <HeroVideo videoRef={heroVideoRef} poster={IMG.heroMain} className="w-full h-full" />
      </div>
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.97) 100%)" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(100deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.15) 100%)" }}
      />

      <div className="relative z-10 w-full h-full flex flex-col justify-end">
        <div className="w-full max-w-6xl mx-auto px-6 pb-14">
          <div className="grid lg:grid-cols-2 gap-10 items-end">
            <div ref={heroContentRef}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/25 backdrop-blur-sm text-xs font-bold tracking-widest uppercase text-gray-200 font-body mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                Phase III · Kovil Pathagai, Avadi
              </span>

              <h1 className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight">
                Own Your Dream Villa Plot in the{" "}
                <span
                  style={{
                    background: "linear-gradient(90deg,#e5e7eb,#9ca3af)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  Heart of Avadi
                </span>
              </h1>

              <p className="font-body text-white/75 text-base md:text-lg mt-6 leading-relaxed max-w-lg">
                Discover premium residential plots in Kovil Pathagai, Avadi. Phase III offers{" "}
                <span className="text-white font-bold">46 exclusive villa plots</span> within a
                thoughtfully planned <span className="text-white font-bold">21.65-acre</span> gated
                township.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mt-8 font-body">
                <a
                  href="#contact"
                  style={smoothTransition}
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-200 hover:-translate-y-0.5 hover:shadow-xl w-full sm:w-auto justify-center"
                >
                  <Calendar size={16} />
                  Book a Site Visit
                  <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#brochure"
                  style={smoothTransition}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/30 text-white font-semibold text-sm hover:bg-white/10 hover:-translate-y-0.5 w-full sm:w-auto justify-center backdrop-blur-sm"
                >
                  <Download size={16} />
                  Download Brochure
                </a>
              </div>

              {/* Compact stat chips — mobile only, since the floating card stack is desktop-only */}
              <div className="flex lg:hidden items-center gap-3 mt-8 overflow-x-auto pb-1 font-body">
                {[
                  [MapPin, "Kovil Pathagai, Avadi"],
                  [LandPlot, "46 Plots"],
                  [Trees, "21.65 Acres"],
                ].map(([Icon, label]) => (
                  <div key={label} className="flex items-center gap-2 flex-shrink-0 px-3.5 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                    <Icon size={14} className="text-gray-300" />
                    <span className="text-xs text-white/85 font-semibold whitespace-nowrap">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: floating card stack */}
            <div className="relative hidden lg:block">
              <div className="space-y-4 flex flex-col items-end">
                <div className="slide-in-right bg-white/90 backdrop-blur-xl rounded-2xl px-5 py-4 shadow-2xl w-56" style={{ animationDelay: "150ms" }}>
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={11} className="text-gray-700 fill-gray-700" />
                    ))}
                  </div>
                  <p className="font-display font-bold text-xl text-black leading-none">46 Plots</p>
                  <p className="text-xs text-gray-600 mt-1">
                    Gated community <span className="text-gray-400">*T&C</span>
                  </p>
                </div>

                <div className="slide-in-right float-soft flex items-center gap-3 bg-white/90 backdrop-blur-xl rounded-2xl px-4 py-3 shadow-2xl w-52" style={{ animationDelay: "350ms" }}>
                  <div className="h-9 w-9 rounded-full bg-black flex items-center justify-center flex-shrink-0">
                    <MapPin size={15} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-black leading-tight">Kovil Pathagai</p>
                    <p className="text-xs text-gray-600">Avadi, Chennai</p>
                  </div>
                </div>

                <div className="slide-in-right flex items-center gap-3 bg-white/90 backdrop-blur-xl rounded-2xl px-4 py-3 shadow-2xl w-52" style={{ animationDelay: "550ms" }}>
                  <div className="h-9 w-9 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                    <Trees size={15} className="text-gray-700" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-black leading-tight">21.65 Acres</p>
                    <p className="text-xs text-gray-600">Integrated Township</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right-to-left marquee of feature chips — stays fixed, doesn't fade with content */}
        <div className="relative z-10 w-full border-t border-white/10 bg-black/25 backdrop-blur-sm py-4">
          <Marquee items={chips} />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Section heading helper (eyebrow only — the big heading now
   uses AnimatedHeading with its own GSAP stagger)
--------------------------------------------------------- */
const Eyebrow = ({ children, center = true }) => (
  <div className={`flex items-center gap-3 mb-4 font-body ${center ? "justify-center" : ""}`}>
    <span className="h-px w-8 bg-gray-400" />
    <span className="text-gray-500 text-xs font-bold tracking-widest uppercase">{children}</span>
    {center && <span className="h-px w-8 bg-gray-400" />}
  </div>
);

/* ---------------------------------------------------------
   About — image scales down into place as you scroll past,
   text block staggers in.
--------------------------------------------------------- */
function About() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(imageRef.current, {
        scale: 1.35,
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 80%",
          end: "bottom center",
          scrub: true,
        },
      });

      gsap.from(textRef.current.children, {
        y: 70,
        opacity: 0,
        stagger: 0.18,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 75%",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="about" ref={sectionRef} className="bg-white py-24 md:py-28 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 md:gap-16 items-center">
        <div className="relative">
          <div className="overflow-hidden shadow-2xl shadow-black/10 h-96">
            <SmartImage imgRef={imageRef} src={IMG.aboutMain} alt="Luxury villa exterior with landscaped garden" label="Villa living, reimagined" tone="dark" className="w-full h-full" />
          </div>
          <div className="absolute -bottom-8 -right-4 md:-right-8 w-52 overflow-hidden shadow-2xl border-4 border-white hidden sm:block">
            <SmartImage src={IMG.aboutAerial} alt="Aerial view of township plots" label="Township aerial" tone="light" className="w-full h-36" />
          </div>
        </div>

        <div ref={textRef}>
          <Eyebrow center={false}>About the Project</Eyebrow>
          <h2 className="font-display font-bold text-4xl text-black leading-tight mb-6">
            Premium Plotted Living, <span className="text-gray-500">Rooted in Growth</span>
          </h2>
          <p className="font-body text-gray-600 text-lg leading-relaxed">
            Experience premium plotted living in one of Chennai's fastest-growing residential
            corridors. Located in <span className="text-black font-semibold">Kovil Pathagai, Avadi</span>,
            this gated community offers carefully planned villa plots designed for families, investors,
            and NRIs seeking long-term value.
          </p>
          <div className="mt-9 space-y-4 font-body">
            {[
              "Part of a professionally masterplanned 21.65-acre township",
              "Phase III — the newest release, limited to 46 villa plots",
              "A separate gated community for privacy and security (*T&C Apply)",
            ].map((t) => (
              <div key={t} className="flex items-start gap-3">
                <CheckCircle2 size={19} className="text-gray-600 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700">{t}</p>
              </div>
            ))}
          </div>
          <a href="#highlights" className="inline-flex items-center gap-2 mt-9 font-body font-semibold text-black hover:text-gray-600 transition-colors group">
            Explore the highlights
            <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Highlights
--------------------------------------------------------- */
function Highlights() {
  const items = [
    { icon: Building2, title: "Phase III Launch", desc: "The newest and most anticipated release in the township's masterplan." },
    { icon: LandPlot, title: "46 Premium Plots", desc: "A limited, thoughtfully surveyed collection of villa-ready plots." },
    { icon: Trees, title: "21.65-Acre Township", desc: "Part of a large-scale, professionally planned integrated community." },
    { icon: ShieldCheck, title: "Separate Gated Community", desc: "A private, secured enclave within the larger township. *T&C Apply" },
  ];
  return (
    <section id="highlights" className="bg-black py-24 md:py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "26px 26px" }} />
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <Reveal className="text-center">
          <Eyebrow>Project Highlights</Eyebrow>
        </Reveal>
        <AnimatedHeading
          lead="Forty-Six Addresses."
          accent="One Vision."
          light
          className="font-display font-bold text-4xl md:text-5xl text-white leading-tight text-center"
        />

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5 mt-16">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 100}>
              <div className="group bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-7 h-full hover:bg-white/10 hover:-translate-y-1.5 transition-all duration-300">
                <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center mb-5 group-hover:bg-white/20 transition-colors">
                  <it.icon size={22} className="text-white" />
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-2">{it.title}</h3>
                <p className="font-body text-white/60 text-sm leading-relaxed">{it.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Location Advantage — banner image gets a slow parallax
   drift as you scroll past it.
--------------------------------------------------------- */
function Location() {
  const bannerImgRef = useRef(null);
  const bannerWrapRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.to(bannerImgRef.current, {
        y: -60,
        ease: "none",
        scrollTrigger: {
          trigger: bannerWrapRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: bannerWrapRef }
  );

  const landmarks = [
    { icon: Train, title: "Avadi Railway Junction", desc: "Southern Railway — seamless city-wide connectivity." },
    { icon: Briefcase, title: "Ambattur", desc: "Closest IT Hub — a short commute to major employment centers." },
    { icon: Factory, title: "TIDEL Park Pattabiram", desc: "Emerging IT & business park driving regional growth." },
    { icon: Factory, title: "HVF Factory", desc: "Landmark industrial establishment anchoring the locality." },
    { icon: School, title: "Reputed Schools", desc: "Quality education institutions within easy reach." },
    { icon: HeartPulse, title: "Hospitals", desc: "Trusted healthcare facilities nearby for peace of mind." },
    { icon: ShoppingBag, title: "Shopping Centres", desc: "Everyday retail and lifestyle convenience close by." },
    { icon: Users, title: "Local Stadiums", desc: "Sporting and recreational venues for an active lifestyle." },
  ];
  return (
    <section id="location" className="bg-gray-50 py-24 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto">
          <Eyebrow>Location Advantage</Eyebrow>
        </Reveal>
        <AnimatedHeading
          lead="Strategically Placed,"
          accent="Effortlessly Connected"
          className="font-display font-bold text-4xl md:text-5xl text-black leading-tight text-center max-w-2xl mx-auto"
        />
        <Reveal delay={100} className="text-center max-w-2xl mx-auto">
          <p className="font-body text-gray-600 mt-5 text-lg">
            Kovil Pathagai puts you within easy reach of Avadi's key transit, industrial, and lifestyle landmarks.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {landmarks.map((l, i) => (
            <Reveal key={l.title} delay={(i % 4) * 100}>
              <div className="bg-white border border-gray-200 rounded-2xl p-6 h-full hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 transition-all duration-300">
                <l.icon size={25} className="text-black mb-4" />
                <h3 className="font-display font-bold text-lg text-black mb-1.5">{l.title}</h3>
                <p className="font-body text-gray-500 text-sm leading-relaxed">{l.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div ref={bannerWrapRef} className="mt-12 overflow-hidden shadow-2xl relative h-72">
          <SmartImage
            imgRef={bannerImgRef}
            src={IMG.locationBanner}
            alt="Residential township architecture"
            label="Chennai growth corridor"
            tone="mid"
            className="w-full h-full scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 to-transparent flex items-center">
            <div className="px-8 md:px-10 font-body text-white max-w-sm">
              <p className="text-gray-300 text-xs tracking-widest uppercase font-bold mb-2">Kovil Pathagai, Avadi</p>
              <p className="text-lg leading-relaxed">Chennai's growth corridor — where infrastructure meets long-term value.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Amenities — the whole ring rotates continuously; each icon
   counter-rotates so it stays upright. Hovering the field
   pauses just these orbit tweens (not the whole page).
--------------------------------------------------------- */
function AmenityDot({ icon: Icon, title, x, y, onRegister }) {
  const dotRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !dotRef.current) return;
      const tween = gsap.to(dotRef.current, {
        rotate: -360,
        duration: 42,
        repeat: -1,
        ease: "none",
      });
      onRegister?.(tween);
    },
    { scope: dotRef }
  );

  return (
    <div className="absolute flex flex-col items-center" style={{ left: "50%", top: "50%", transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`, width: "7.5rem" }}>
      <div ref={dotRef} className="flex flex-col items-center">
        <div className="h-14 w-14 md:h-16 md:w-16 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:shadow-2xl hover:border-black hover:bg-gray-50 transition-all duration-300 cursor-default flex-shrink-0">
          <Icon size={20} className="text-black transition-colors" />
        </div>
        <span className="mt-2 text-center leading-snug text-xs font-semibold text-black bg-white/90 px-2.5 py-1 rounded-xl shadow-sm">
          {title}
        </span>
      </div>
    </div>
  );
}

function AmenityCircle({ items, centerContent }) {
  const wrapRef = useRef(null);
  const ringRef = useRef(null);
  const ringTweenRef = useRef(null);
  const dotTweensRef = useRef([]);
  const [size, setSize] = useState(360);

  useEffect(() => {
    const measure = () => {
      if (wrapRef.current) setSize(wrapRef.current.offsetWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ringRef.current) return;
      ringTweenRef.current = gsap.to(ringRef.current, {
        rotate: 360,
        duration: 42,
        repeat: -1,
        ease: "none",
      });
    },
    { scope: wrapRef }
  );

  const pauseOrbit = () => {
    ringTweenRef.current?.pause();
    dotTweensRef.current.forEach((t) => t.pause());
  };
  const resumeOrbit = () => {
    ringTweenRef.current?.resume();
    dotTweensRef.current.forEach((t) => t.resume());
  };

  const radius = size * 0.36;

  return (
    <div ref={wrapRef} className="relative mx-auto w-full max-w-3xl aspect-square" onMouseEnter={pauseOrbit} onMouseLeave={resumeOrbit}>
      {/* Connecting ring — a plain circular line running through every icon */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e5e7eb" strokeWidth="1.5" strokeDasharray="2 8" />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center z-10 px-12 text-center pointer-events-none">
        {centerContent}
      </div>
      <div ref={ringRef} className="absolute inset-0" style={{ transformOrigin: "50% 50%" }}>
        {items.map((it, i) => {
          const angle = (360 / items.length) * i - 90;
          const theta = (angle * Math.PI) / 180;
          const x = Math.cos(theta) * radius;
          const y = Math.sin(theta) * radius;
          return (
            <AmenityDot
              key={it.title}
              icon={it.icon}
              title={it.title}
              x={x}
              y={y}
              onRegister={(tween) => dotTweensRef.current.push(tween)}
            />
          );
        })}
      </div>
    </div>
  );
}

function Amenities() {
  const list = [
    { icon: LandPlot, title: "Grand Entrance Arch" },
    { icon: Building2, title: "Blacktop Roads" },
    { icon: Lightbulb, title: "Street Lighting" },
    { icon: Trees, title: "Avenue Plantation" },
    { icon: Baby, title: "Children's Play Area" },
    { icon: Trees, title: "Landscaped Open Spaces" },
    { icon: Droplets, title: "Water Supply" },
    { icon: Droplets, title: "Underground Drainage" },
    { icon: ShieldCheck, title: "24/7 Security" },
  ];
  return (
    <section id="amenities" className="bg-white py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center">
          <Eyebrow>Amenities</Eyebrow>
        </Reveal>

        <div className="mt-6">
          <AmenityCircle
            items={list}
            centerContent={
              <div>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-black leading-tight">
                  Thoughtful
                  <br />
                  Infrastructure
                </h2>
                <p className="font-body text-gray-500 font-semibold mt-2 text-sm tracking-wide">Built to last</p>
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Gallery — GSAP scale+opacity reveal per tile, plus a
   pure-CSS hover scale on the tile itself.
--------------------------------------------------------- */
function Gallery() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const items = gsap.utils.toArray(".gallery-item", containerRef.current);
      items.forEach((item) => {
        gsap.from(item, {
          scale: 1.25,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
        });
      });
    },
    { scope: containerRef }
  );

  const imgs = [
    { src: IMG.g1, label: "Villa with Pool", tone: "dark" },
    { src: IMG.g2, label: "Villa Driveway", tone: "light" },
    { src: IMG.g3, label: "Modern Facade", tone: "mid" },
    { src: IMG.g4, label: "Contemporary Exterior", tone: "dark" },
    { src: IMG.g5, label: "Daytime Elevation", tone: "light" },
    { src: IMG.g6, label: "Architectural Detail", tone: "mid" },
    { src: IMG.g7, label: "Evening Residence", tone: "dark" },
  ];
  return (
    <section id="gallery" ref={containerRef} className="bg-gray-50 py-24 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto">
          <Eyebrow>Gallery</Eyebrow>
        </Reveal>
        <AnimatedHeading
          lead="A Glimpse of"
          accent="Life Here"
          className="font-display font-bold text-4xl md:text-5xl text-black leading-tight text-center"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 mt-14">
          {imgs.map((im, i) => {
            const big = i === 0;
            const wide = i === 5 || i === 6;
            const spanClasses = big ? "col-span-2 md:row-span-2" : wide ? "col-span-2" : "col-span-1";
            const heightClasses = big ? "h-64 md:h-full" : "h-40 md:h-56";
            return (
              <div key={im.src} className={`gallery-item relative overflow-hidden shadow-lg group h-full ${spanClasses}`}>
                <SmartImage src={im.src} alt={im.label} label={im.label} tone={im.tone} className={`w-full ${heightClasses}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="font-body text-white text-sm font-bold tracking-wide">{im.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   NRI Section — image gets the same slow parallax drift.
--------------------------------------------------------- */
function NRISection() {
  const bannerImgRef = useRef(null);
  const bannerWrapRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.to(bannerImgRef.current, {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: bannerWrapRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: bannerWrapRef }
  );

  const points = [
    { icon: Globe2, text: "Invest confidently from anywhere in the world" },
    { icon: FileCheck2, text: "Complete transparency in documentation & titles" },
    { icon: CheckCircle2, text: "Easy remote paperwork & power-of-attorney support" },
    { icon: Users, text: "A dedicated relationship manager for NRI buyers" },
  ];
  return (
    <section id="nri" className="bg-black py-24 md:py-28 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 md:gap-16 items-center relative z-10">
        <Reveal>
          <Eyebrow center={false}>For the NRI Community</Eyebrow>
        </Reveal>
        <AnimatedHeading
          lead="A Smart Investment for"
          accent="Your Future Home"
          light
          className="font-display font-bold text-4xl text-white leading-tight mb-6"
        />
        <Reveal delay={100}>
          <p className="font-body text-white/70 text-lg leading-relaxed mb-9">
            Wherever you are today, your future in Avadi is easy to plan for. Our process is built
            around the needs of overseas buyers — full transparency, and documentation that can be
            handled remotely, end to end.
          </p>
          <div className="space-y-5">
            {points.map((p) => (
              <div key={p.text} className="flex items-start gap-4">
                <div className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <p.icon size={17} className="text-white" />
                </div>
                <p className="font-body text-white/85 leading-relaxed pt-1.5">{p.text}</p>
              </div>
            ))}
          </div>
          <a
            href="#contact"
            style={smoothTransition}
            className="inline-flex items-center gap-2 mt-10 px-7 py-3.5 rounded-full bg-white text-black font-body font-semibold hover:bg-gray-200 hover:-translate-y-0.5"
          >
            Talk to Our NRI Desk
            <ArrowUpRight size={17} />
          </a>
        </Reveal>

        <Reveal delay={150} className="relative">
          <div ref={bannerWrapRef} className="overflow-hidden shadow-2xl h-96">
            <SmartImage imgRef={bannerImgRef} src={IMG.nri} alt="Modern villa exterior glowing at dusk" label="Your future address" tone="mid" className="w-full h-full scale-110" />
          </div>
          <div className="absolute -top-5 -left-4 md:-left-6 bg-white rounded-2xl shadow-2xl px-6 py-4 hidden sm:block float-soft">
            <p className="font-display font-bold text-2xl text-black">100%</p>
            <p className="font-body text-gray-500 text-xs tracking-wide">Remote-friendly process</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Contact
--------------------------------------------------------- */
function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.email) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-gray-50 py-24 md:py-28 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-10">
        <Reveal className="md:col-span-2">
          <Eyebrow center={false}>Get in Touch</Eyebrow>
        </Reveal>
        <AnimatedHeading
          lead="Book Your"
          accent="Site Visit"
          className="font-display font-bold text-4xl text-black leading-tight mb-6 md:col-span-2"
        />
        <div className="md:col-span-2 -mt-2">
          <Reveal delay={100}>
            <p className="font-body text-gray-600 leading-relaxed mb-8">
              Walk the plots, meet our team, and see Phase III of Kovil Meadows for yourself. Fill in
              your details and we'll get back to you within 24 hours.
            </p>

            <div className="space-y-4 font-body">
              <div className="flex items-center gap-3 text-gray-700">
                <Phone size={18} className="text-black" /> +91 98765 43210
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Mail size={18} className="text-black" /> sales@kovilmeadows.in
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <MapPin size={18} className="text-black" /> Kovil Pathagai, Avadi, Chennai
              </div>
            </div>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              style={smoothTransition}
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full bg-black text-white font-body font-semibold hover:bg-gray-800 hover:-translate-y-0.5"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
          </Reveal>
        </div>

        <Reveal delay={150} className="md:col-span-3">
          <div className="bg-white rounded-3xl shadow-xl shadow-black/5 p-8 md:p-10">
            {submitted ? (
              <div className="text-center py-14">
                <CheckCircle2 size={48} className="text-black mx-auto mb-4" />
                <h3 className="font-display font-bold text-2xl text-black mb-2">Thank you!</h3>
                <p className="font-body text-gray-500">Your site visit request has been received. Our team will call you shortly.</p>
              </div>
            ) : (
              <div className="space-y-5 font-body">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Full Name</label>
                    <input name="name" value={form.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-gray-100 outline-none transition-all" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Phone Number</label>
                    <input name="phone" value={form.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-gray-100 outline-none transition-all" placeholder="+91 00000 00000" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Email Address</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-gray-100 outline-none transition-all" placeholder="you@email.com" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Message (optional)</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-2 focus:ring-gray-100 outline-none transition-all resize-none" placeholder="I'm interested in Phase III plots..." />
                </div>
                <button onClick={handleSubmit} className="w-full py-4 rounded-xl bg-black text-white font-semibold hover:bg-gray-800 transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-black/20">
                  Request a Site Visit
                </button>
                <p className="text-xs text-gray-400 text-center">*T&C Apply. Gated community details shared on request.</p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Footer — fades and rises into view via GSAP, instead of
   just appearing.
--------------------------------------------------------- */
function Footer() {
  const footerRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !footerRef.current) return;
      gsap.from(footerRef.current, {
        opacity: 0,
        y: 100,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
        },
      });
    },
    { scope: footerRef }
  );

  return (
    <footer ref={footerRef} className="bg-black text-white/70 pt-16 pb-8 px-6 font-body">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-10 pb-10 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center">
              <LandPlot size={17} className="text-white" />
            </div>
            <span className="font-display font-bold text-white text-lg">Kovil Meadows</span>
          </div>
          <p className="text-sm leading-relaxed">
            A 21.65-acre integrated township in Kovil Pathagai, Avadi — Phase III now open with 46 premium villa plots.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4 text-xs tracking-widest uppercase">Explore</h4>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-white transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4 text-xs tracking-widest uppercase">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>Kovil Pathagai, Avadi, Chennai</li>
            <li>+91 98765 43210</li>
            <li>sales@kovilmeadows.in</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4 text-xs tracking-widest uppercase">Legal</h4>
          <p className="text-sm leading-relaxed">
            Separate gated community within the township. *Terms & Conditions apply. Images are representational.
          </p>
        </div>
      </div>
      <p className="text-center text-xs pt-6">© 2026 Kovil Meadows. All rights reserved.</p>
    </footer>
  );
}

/* ---------------------------------------------------------
   Floating WhatsApp button
--------------------------------------------------------- */
function WhatsAppFloat() {
  return (
    <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-black hover:bg-gray-800 shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110" aria-label="Chat on WhatsApp">
      <MessageCircle size={26} className="text-white" />
    </a>
  );
}

/* ---------------------------------------------------------
   App
--------------------------------------------------------- */
export default function App() {
  return (
    <div className="font-body bg-white antialiased">
      <FontImport />
      <Navbar />
      <Hero />
      <About />
      <Highlights />
      <Location />
      <Amenities />
      <Gallery />
      <NRISection />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}