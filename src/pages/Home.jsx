import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck, Zap, Factory, Truck, Settings2, Headset,
  Stethoscope, Siren, FlameKindling, Landmark, LifeBuoy, Wrench,
} from "lucide-react";
import Seo, { SITE_URL } from "../lib/seo";
import Beacon from "../components/Beacon";
import ProductCard from "../components/ProductCard";
import { PRODUCTS } from "../data/products";
import { useScrollReveal, useParallax } from "../lib/useScrollReveal";
import SplashCursor from "../lib/SplashCursor";

/* ─── data ─────────────────────────────────────────── */
const WHY_US = [
  { icon: ShieldCheck, title: "Industry Expertise", text: "Years of focused experience in emergency vehicle safety solutions." },
  { icon: Zap, title: "Advanced Technology", text: "Modern LED warning systems with superior visibility and durability." },
  { icon: Factory, title: "Quality Manufacturing", text: "Built with high-grade materials and stringent quality standards." },
  { icon: Truck, title: "Nationwide Supply", text: "Serving customers across every state and union territory of India." },
  { icon: Settings2, title: "Customized Solutions", text: "Products tailored to different emergency vehicle applications." },
  { icon: Headset, title: "Reliable Support", text: "Professional consultation and dependable after-sales assistance." },
];

const INDUSTRIES = [
  { icon: Stethoscope, title: "Ambulance Services", text: "Reliable lighting and siren systems for emergency medical transportation." },
  { icon: Siren, title: "Police Departments", text: "Advanced warning and communication systems for law enforcement vehicles." },
  { icon: FlameKindling, title: "Fire & Rescue Services", text: "High-visibility lighting solutions for rapid emergency response." },
  { icon: Landmark, title: "Government Agencies", text: "Customized warning systems for public safety fleets." },
  { icon: LifeBuoy, title: "Disaster Management Units", text: "Specialized emergency warning equipment for critical operations." },
  { icon: Wrench, title: "Fleet Builders & Fabricators", text: "OEM and custom emergency vehicle equipment solutions." },
];

/* ─── helper: attach IntersectionObserver to a section ─ */
function useSectionReveal(threshold = 0.12) {
  const ref = useRef(null);
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const items = section.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [threshold]);
  return ref;
}

/* ─── 3-D interactive beacon image ───────────────────── */
function Beacon3D() {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);
  const glowRef = useRef(null);
  const badge1 = useRef(null);
  const badge2 = useRef(null);
  const badge3 = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const current = useRef({ rx: 0, ry: 0 });
  const frameRef = useRef(null);

  // useEffect(() => {
  //   const el = wrapRef.current;
  //   if (!el) return;

  //   function onMove(e) {
  //     const rect = el.getBoundingClientRect();
  //     const cx = rect.left + rect.width / 2;
  //     const cy = rect.top + rect.height / 2;
  //     mouse.current = {
  //       x: (e.clientX - cx) / (rect.width / 2),
  //       y: (e.clientY - cy) / (rect.height / 2),
  //     };
  //   }
  //   function onLeave() { mouse.current = { x: 0, y: 0 }; }
  //   el.addEventListener("mousemove", onMove);
  //   el.addEventListener("mouseleave", onLeave);

  //   function lerp(a, b, t) { return a + (b - a) * t; }

  //   function animate() {
  //     const targetRx = mouse.current.y * -18;
  //     const targetRy = mouse.current.x * 22;
  //     current.current.rx = lerp(current.current.rx, targetRx, 0.08);
  //     current.current.ry = lerp(current.current.ry, targetRy, 0.08);
  //     const { rx, ry } = current.current;

  //     if (wrapRef.current) {
  //       wrapRef.current.style.transform =
  //         `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  //     }
  //     /* parallax layers at different depths */
  //     if (imgRef.current) {
  //       imgRef.current.style.transform =
  //         `translateX(${ry * 1.5}px) translateY(${rx * -1.5}px) translateZ(0px)`;
  //     }
  //     if (glowRef.current) {
  //       glowRef.current.style.transform =
  //         `translateX(${ry * 3}px) translateY(${rx * -3}px)`;
  //     }
  //     if (badge1.current) {
  //       badge1.current.style.transform =
  //         `translateX(${ry * 6}px) translateY(${rx * -4}px) translateZ(60px)`;
  //     }
  //     if (badge2.current) {
  //       badge2.current.style.transform =
  //         `translateX(${ry * 5}px) translateY(${rx * -5}px) translateZ(50px)`;
  //     }
  //     if (badge3.current) {
  //       badge3.current.style.transform =
  //         `translateX(${ry * 4}px) translateY(${rx * -3}px) translateZ(40px)`;
  //     }
  //     frameRef.current = requestAnimationFrame(animate);
  //   }
  //   frameRef.current = requestAnimationFrame(animate);

  //   return () => {
  //     el.removeEventListener("mousemove", onMove);
  //     el.removeEventListener("mouseleave", onLeave);
  //     cancelAnimationFrame(frameRef.current);
  //   };
  // }, []);

  return (
    <div
      ref={wrapRef}
      className="hero-orb relative mx-auto w-full max-w-xl aspect-square select-none cursor-grab active:cursor-grabbing"
      style={{ transformStyle: "preserve-3d", transition: "transform 0.04s linear" }}
    >
      {/* ambient pulse glow */}
      <div
        ref={glowRef}
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 60%, rgba(32, 69, 255, 0.35) 0%, rgba(85, 56, 229, 0.12) 50%, transparent 75%)",
          filter: "blur(28px)",
          animation: "beacon-glow 3s ease-in-out infinite",
        }}
      />

      {/* dashed orbit ring – outer */}
      <div className="absolute inset-0 animate-spin-slow pointer-events-none">
        <svg viewBox="0 0 300 300" className="w-full h-full">
          <circle cx="150" cy="150" r="120" fill="none" stroke="#FFB020"
            strokeWidth="1" strokeDasharray="5 9" opacity="0.22" />
        </svg>
      </div>
      {/* dashed orbit ring – inner reverse */}
      <div className="absolute inset-6 pointer-events-none"
        style={{ animation: "spin-slow 24s linear infinite reverse" }}>
        <svg viewBox="0 0 300 300" className="w-full h-full">
          <circle cx="150" cy="150" r="100" fill="none" stroke="#E5383B"
            strokeWidth="1" strokeDasharray="3 13" opacity="0.18" />
        </svg>
      </div>

      {/* real product image */}
      <div
        ref={imgRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ transition: "transform 0.04s linear" }}
      >
        <img
          src="/hero-beacon.png"
          alt="ECTROAUTOS Emergency LED Beacon"
          draggable={false}
          className="w-full h-full object-contain drop-shadow-[0_0_40px_rgba(255,176,32,0.45)]"
          style={{ filter: "drop-shadow(0 0 32px rgba(255,176,32,0.5))" }}
        />
      </div>

      {/* floating spec badges at staggered depths */}
      <div
        ref={badge1}
        className="absolute top-20 right-20 bg-charcoal/90 backdrop-blur-sm text-amber text-[10px] font-mono px-3 py-1.5 rounded-lg border border-amber/20 pointer-events-none"
        style={{ transition: "transform 0.04s linear" }}
      >
        IP66 RATED
      </div>
      <div
        ref={badge2}
        className="absolute bottom-20 left-20 bg-amber text-charcoal text-[10px] font-mono font-bold px-3 py-1.5 rounded-lg pointer-events-none shadow-lg"
        style={{ transition: "transform 0.04s linear" }}
      >
        360° VISIBILITY
      </div>
      <div
        ref={badge3}
        className="absolute top-1/2 left-0 bg-charcoal/80 backdrop-blur-sm text-paper/80 text-[10px] font-mono px-2.5 py-1 rounded-lg border border-charcoal-line/30 pointer-events-none"
        style={{ transition: "transform 0.04s linear" }}
      >
        LED · 12-24V
      </div>
    </div>
  );
}

/* ─── animated stat counter ──────────────────────────── */
function StatCounter({ to, suffix = "", label }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useScrollReveal({ threshold: 0.5 });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const step = 16;
    const increment = to / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= to) { setCount(to); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [inView, to]);

  return (
    <div ref={ref} className="text-center reveal reveal-stagger">
      <div className="font-display text-4xl text-amber tracking-wide">{count}{suffix}</div>
      <div className="eyebrow text-paper/50 mt-1">{label}</div>
    </div>
  );
}

/* ─── page component ─────────────────────────────────── */
export default function Home() {
  const heroRef = useSectionReveal(0.05);
  const statsRef = useSectionReveal(0.2);
  const whyRef = useSectionReveal(0.1);
  const productsRef = useSectionReveal(0.08);
  const industriesRef = useSectionReveal(0.1);
  const seoRef = useSectionReveal(0.2);
  const ctaRef = useSectionReveal(0.2);

  /* subtle parallax on hero background */
  const { ref: heroBgRef, offset: heroOffset } = useParallax({ strength: 30 });

  return (
    <>
      <Seo
        title="Emergency Vehicle Lighting & Siren Systems Manufacturer India"
        description="ECTROAUTOS Pvt. Ltd. is a Kerala-based manufacturer and supplier of emergency vehicle lighting systems, LED light bars, sirens, warning beacons, and public address systems for ambulances, police, fire rescue, and government fleets across India."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "ECTROAUTOS Pvt. Ltd. (OPC)",
          url: SITE_URL,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Vazhakulam",
            addressLocality: "Ernakulam",
            addressRegion: "Kerala",
            addressCountry: "IN",
          },
          telephone: "+91-8714914848",
          description: "Manufacturer and supplier of emergency vehicle lighting systems, sirens, beacons, and public address systems across India.",
        }}
      />

      {/* ── Hero ───────────────────────────────────────────── */}
      <section ref={heroRef} className="bg-charcoal text-paper relative overflow-hidden min-h-[90vh] flex items-center">
        <SplashCursor/>
        {/* background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none z-0"
        >
          <source src="/banner-bg.webm" type="video/webm" />
        </video>

        {/* parallax grid bg */}
        <div
          ref={heroBgRef}
          className="parallax-bg absolute inset-0 opacity-[0.04] z-0"
          style={{
            backgroundImage: "linear-gradient(#FFB020 1px, transparent 1px), linear-gradient(90deg, #FFB020 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            transform: `translateY(${heroOffset}px)`,
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 md:pt-48 md:pb-24 grid md:grid-cols-2 gap-12 items-center w-full">
          {/* text — slides from left */}
          <div className="reveal-left">
            <div className="flex items-center gap-2 mb-5">
              <Beacon color="amber" />
              <span className="eyebrow text-amber">India · Emergency Vehicle Equipment</span>
            </div>
            <h1 className="font-display uppercase text-4xl sm:text-5xl leading-[1.1] tracking-wide mb-6">
              India's Trusted Emergency Vehicle Lighting &amp; Sound Systems Manufacturer
            </h1>
            <p className="text-paper/70 text-md mb-8 max-w-xl">
              ECTROAUTOS Pvt. Ltd. (OPC) designs, manufactures, and supplies advanced lighting,
              siren, public address, and warning systems for ambulances, police vehicles, fire
              &amp; rescue units, and government fleets across India.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/order" className="px-6 py-3 rounded bg-amber text-charcoal font-semibold hover:bg-amber-dim transition">
                Request a Quote
              </Link>
              <Link to="/products" className="px-6 py-3 rounded border border-paper/30 hover:border-paper transition">
                View Products
              </Link>
            </div>
            <p className="eyebrow text-paper/40 mt-8">Manufactured in Kerala · Delivered Across India</p>
          </div>

          {/* 3D interactive beacon — slides from right */}
          <div className="reveal-right">
            <Beacon3D />
          </div>
        </div>
      </section>

      {/* ── Stats strip ─────────────────────────────────────── */}
      <section ref={statsRef} className="bg-charcoal-soft border-y border-charcoal-line py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCounter to={6} suffix="+" label="Product Lines" />
          <StatCounter to={28} suffix="+" label="States Served" />
          <StatCounter to={100} suffix="%" label="Quality Tested" />
          <StatCounter to={360} suffix="°" label="Warning Coverage" />
        </div>
      </section>

      {/* ── Why choose us ───────────────────────────────────── */}
      <section ref={whyRef} className="py-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12 max-w-2xl reveal">
          <span className="eyebrow text-amber-dim">Why Choose Ectroautos</span>
          <h2 className="font-display uppercase text-3xl mt-2 tracking-wide">
            Built for Emergency Response, Tested for Reliability
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {WHY_US.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              className="reveal reveal-stagger p-6 rounded-lg border border-charcoal-line/20 bg-paper"
              style={{ "--stagger-delay": `${i * 90}ms` }}
            >
              <Icon className="text-amber-dim mb-4" size={28} />
              <h3 className="font-display uppercase text-base tracking-wide mb-2">{title}</h3>
              <p className="text-sm text-charcoal/70">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Products ────────────────────────────────────────── */}
      <section ref={productsRef} className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4 reveal">
            <div>
              <span className="eyebrow text-amber-dim">Our Products</span>
              <h2 className="font-display uppercase text-3xl mt-2 tracking-wide">
                Lighting, Sound &amp; Control Systems
              </h2>
            </div>
            <Link to="/products" className="text-sm font-semibold hover:text-amber-dim">
              View full catalog →
            </Link>
          </div>
          {/* perspective wrapper so child cards share a 3D space */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6" style={{ perspective: "1200px" }}>
            {PRODUCTS.map((p, i) => (
              <ProductCard key={p.slug} product={p} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Industries ──────────────────────────────────────── */}
      <section ref={industriesRef} className="py-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12 max-w-2xl reveal">
          <span className="eyebrow text-amber-dim">Industries We Serve</span>
          <h2 className="font-display uppercase text-3xl mt-2 tracking-wide">
            Equipping Every Emergency Response Fleet
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {INDUSTRIES.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              className="reveal reveal-stagger flex gap-4 p-6 rounded-lg bg-charcoal text-paper"
              style={{ "--stagger-delay": `${i * 80}ms` }}
            >
              <Icon className="text-amber shrink-0" size={26} />
              <div>
                <h3 className="font-display uppercase text-sm tracking-wide mb-1">{title}</h3>
                <p className="text-sm text-paper/60">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SEO content ─────────────────────────────────────── */}
      <section ref={seoRef} className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 reveal">
          <h2 className="font-display uppercase text-2xl tracking-wide mb-4">
            Emergency Vehicle Lighting Systems Manufacturer in India
          </h2>
          <p className="text-charcoal/70 leading-relaxed mb-4">
            ECTROAUTOS is one of India's emerging manufacturers and suppliers of emergency
            vehicle lighting systems, ambulance warning lights, police sirens, LED light bars,
            beacon lights, strobe lights, public address systems, and emergency vehicle safety
            equipment. From ambulance fleets and police departments to fire rescue units and
            government agencies, we deliver reliable warning solutions designed for maximum
            visibility, durability, and operational performance.
          </p>
          <p className="text-charcoal/70 leading-relaxed">
            Located in Vazhakulam, Ernakulam, Kerala, we proudly serve customers throughout
            India with high-quality products, professional support, and customized solutions
            for a wide range of emergency vehicle applications.
          </p>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section ref={ctaRef} className="bg-charcoal text-paper py-20 relative overflow-hidden">
        {/* decorative rings */}
        <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full border border-amber/10 animate-spin-slow" />
        <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full border border-amber/20" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center reveal">
          <h2 className="font-display uppercase text-2xl sm:text-3xl tracking-wide mb-4">
            Looking for Reliable Emergency Vehicle Equipment?
          </h2>
          <p className="text-paper/60 mb-8 max-w-xl mx-auto">
            Talk to our team about product inquiries, dealership opportunities, and customized
            solutions for your fleet.
          </p>
          <Link
            to="/order"
            className="inline-block px-8 py-3 rounded bg-amber text-charcoal font-semibold hover:bg-amber-dim transition"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </>
  );
}