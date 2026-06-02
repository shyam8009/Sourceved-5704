import { useState, useEffect, useRef } from "react";
import {
  ArrowRight, CheckCircle2, ChevronRight, Menu, X,
  TrendingUp, Zap, Code2, Shield, Clock, Users,
  BarChart3, Layers, Star, ArrowUpRight,
} from "lucide-react";

// ─── InView hook ──────────────────────────────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    obs.observe(el); return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn); return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(247,245,240,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid #E2E0DA" : "none",
      transition: "all 0.3s ease",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "18px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 4, background: "#1C4ED8", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Layers size={16} color="#fff" />
          </div>
          <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: "1.2rem", color: "#1A1A1A", letterSpacing: "-0.02em" }}>Sourceved</span>
        </div>

        {/* Desktop nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: 36 }} className="hidden md:flex">
          {["Services", "Solutions", "Case Studies", "About"].map(item => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`}
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: "0.875rem", color: "#6B7280", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#1A1A1A")}
              onMouseLeave={e => (e.currentTarget.style.color = "#6B7280")}
            >{item}</a>
          ))}
        </nav>

        <a href="#contact" className="btn-primary hidden md:inline-flex" style={{ padding: "10px 22px", fontSize: "0.82rem" }}>
          Get Free Audit <ArrowRight size={14} />
        </a>

        <button className="md:hidden" onClick={() => setOpen(!open)} style={{ background: "none", border: "none", cursor: "pointer", color: "#1A1A1A" }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div style={{ background: "#fff", borderBottom: "1px solid #E2E0DA", padding: "16px 32px 24px" }}>
          {["Services", "Solutions", "Case Studies", "About"].map(item => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`}
              style={{ display: "block", padding: "12px 0", borderBottom: "1px solid #E2E0DA", color: "#3D3D3D", fontFamily: "'Inter',sans-serif", fontSize: "0.9rem", textDecoration: "none" }}
              onClick={() => setOpen(false)}>{item}</a>
          ))}
          <a href="#contact" className="btn-primary" style={{ marginTop: 16, padding: "12px 24px" }}>Get Free Audit</a>
        </div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{ background: "#F7F5F0", paddingTop: 120, paddingBottom: 0, overflow: "hidden", position: "relative" }}>
      {/* Subtle dot grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.4,
        backgroundImage: "radial-gradient(circle, #C9C4BA 1px, transparent 1px)",
        backgroundSize: "28px 28px",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "60px 32px 0", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="flex flex-col md:grid">

          {/* Left */}
          <div>
            {/* Badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px",
              borderRadius: 999, background: "#FEF2F2", border: "1px solid #FECACA",
              marginBottom: 28,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#EF4444", display: "inline-block" }} />
              <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.72rem", color: "#DC2626", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                Sitecore Standard Support Ends June 2026
              </span>
            </div>

            {/* Headline */}
            <h1 className="display" style={{ fontSize: "clamp(2.8rem, 5vw, 4.2rem)", color: "#1A1A1A", marginBottom: 24, lineHeight: 1.03 }}>
              Stop Letting Legacy CMS{" "}
              <em style={{ fontStyle: "italic", color: "#1C4ED8" }}>Complexity</em>{" "}
              Drain Your Digital Agility.
            </h1>

            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", color: "#6B7280", lineHeight: 1.75, maxWidth: 500, marginBottom: 36 }}>
              Whether you need a seamless Sitecore modernization, a move to XM Cloud, or a strategic migration to a new headless CMS — Sourceved delivers enterprise digital experiences without the enterprise bloat.
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#contact" className="btn-primary">
                Claim Your Free CMS Audit <ArrowRight size={16} />
              </a>
              <a href="#solutions" className="btn-outline">
                See Solutions <ChevronRight size={16} />
              </a>
            </div>

            {/* Stats row */}
            <div style={{ display: "flex", gap: 36, marginTop: 48, paddingTop: 36, borderTop: "1px solid #E2E0DA", flexWrap: "wrap" }}>
              {[
                { v: "150+", l: "Enterprise Projects" },
                { v: "40%", l: "Cost Reduction" },
                { v: "90%", l: "Faster Campaigns" },
                { v: "24/7", l: "Managed Support" },
              ].map(({ v, l }) => (
                <div key={l}>
                  <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: "1.8rem", color: "#1C4ED8", lineHeight: 1, letterSpacing: "-0.02em" }}>{v}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", color: "#6B7280", marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual block */}
          <div className="hidden md:block" style={{ position: "relative" }}>
            {/* Main card */}
            <div style={{
              background: "#1C4ED8", borderRadius: 8, padding: 40,
              position: "relative", overflow: "hidden",
            }}>
              {/* Pattern */}
              <div style={{
                position: "absolute", inset: 0, opacity: 0.06,
                backgroundImage: "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: 20 }}>
                  Our CMS Expertise
                </p>
                {[
                  { name: "Sitecore", pct: 95 },
                  { name: "Optimizely", pct: 88 },
                  { name: "Umbraco", pct: 82 },
                  { name: "Drupal", pct: 78 },
                  { name: "Kentico", pct: 74 },
                ].map(({ name, pct }) => (
                  <div key={name} style={{ marginBottom: 18 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "#fff", fontWeight: 500 }}>{name}</span>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.6)" }}>{pct}%</span>
                    </div>
                    <div style={{ height: 4, background: "rgba(255,255,255,0.15)", borderRadius: 2 }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: "#fff", borderRadius: 2 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div style={{
              position: "absolute", bottom: -20, left: -20,
              background: "#fff", borderRadius: 8, padding: "16px 20px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{ width: 40, height: 40, borderRadius: 6, background: "#EEF3FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <CheckCircle2 size={20} color="#1C4ED8" />
              </div>
              <div>
                <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: "1rem", color: "#1A1A1A" }}>Vendor-Agnostic</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#6B7280" }}>Platform-fit, not platform-push</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave separator */}
      <div style={{ height: 60, background: "#fff", clipPath: "ellipse(55% 100% at 50% 100%)", marginTop: 60 }} />
    </section>
  );
}

// ─── Trust Bar ────────────────────────────────────────────────────────────────
function TrustBar() {
  const logos = [
    { src: "/logo-sitecore.png", alt: "Sitecore" },
    { src: "/logo-optimizely.png", alt: "Optimizely" },
    { src: "/logo-umbraco.png", alt: "Umbraco" },
    { src: "/logo-kentico.png", alt: "Kentico" },
    { src: "/logo-drupal.png", alt: "Drupal" },
    { src: "/logo-wordpress.png", alt: "WordPress" },
  ];

  return (
    <section style={{ background: "#fff", borderBottom: "1px solid #E2E0DA", padding: "40px 0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px" }}>
        <p style={{ textAlign: "center", fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.14em", color: "#b0b7c3", textTransform: "uppercase", marginBottom: 28 }}>
          Certified Partner Technology Expertise
        </p>
        <div style={{ overflow: "hidden" }}>
          <div className="marquee-track" style={{ display: "flex", gap: 64, alignItems: "center", width: "max-content" }}>
            {[...logos, ...logos].map((l, i) => (
              <img key={i} src={l.src} alt={l.alt} className="logo-partner"
                style={{ height: 26, objectFit: "contain", maxWidth: 110 }}
                onError={e => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
              />
            ))}
          </div>
        </div>

        {/* Clutch */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: 32 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "10px 20px", border: "1px solid #E2E0DA", borderRadius: 6, background: "#F7F5F0" }}>
            <img src="/badge-clutch.png" alt="Clutch Top Developer" style={{ height: 38, objectFit: "contain" }}
              onError={e => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
            <div>
              <div style={{ display: "flex", gap: 2, marginBottom: 2 }}>
                {[1,2,3,4,5].map(s => <Star key={s} size={11} fill="#F59E0B" color="#F59E0B" />)}
              </div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", color: "#6B7280" }}>Top Rated on Clutch</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Role Tabs ────────────────────────────────────────────────────────────────
type Tab = "executives" | "marketers" | "developers";

function RoleTabs() {
  const [active, setActive] = useState<Tab>("executives");
  const { ref, inView } = useInView();

  const tabs: { id: Tab; label: string; short: string; icon: React.ReactNode }[] = [
    { id: "executives", label: "Business Owners & Executives", short: "Executives", icon: <BarChart3 size={15} /> },
    { id: "marketers", label: "Digital Marketers", short: "Marketers", icon: <Zap size={15} /> },
    { id: "developers", label: "Developers & IT Architects", short: "Developers", icon: <Code2 size={15} /> },
  ];

  const content: Record<Tab, { focus: string; challenge: string; solution: string; bullets: string[] }> = {
    executives: {
      focus: "ROI Focus",
      challenge: "You're paying premium enterprise licensing fees for features your team rarely uses — while continuously paying expensive agencies just to keep the platform running. With Sitecore's standard support ending June 2026, you face a massive spike in premium support costs.",
      solution: "We map your business utilization to the right platform. Our specialized accelerators deliver a 40% more cost-efficient Sitecore upgrade. If Sitecore is overkill, we migrate you to a right-sized platform like Umbraco or Drupal — slashing licensing fees and eliminating vendor lock-in.",
      bullets: ["40% more cost-efficient upgrades", "Right-sized platform selection", "Eliminate vendor lock-in", "Sitecore XM Cloud migration"],
    },
    marketers: {
      focus: "Agility Focus",
      challenge: "You're tired of the \"spinning mosaic of death\" in the Experience Editor and relying on IT developers just to change a button. Your personalization strategies are stalled because the rules engine is too complex without technical intervention.",
      solution: "We decouple your content from your code. Whether through a modernized headless Sitecore or a new agile CMS, we empower you with no-code visual builders. Launch campaigns 90% faster and regain total control of your digital time-to-market.",
      bullets: ["90% faster campaign launches", "No-code visual builders", "Effortless personalization", "Zero developer dependency for content"],
    },
    developers: {
      focus: "Architecture Focus",
      challenge: "Your team is battling slow Docker container performance, memory crashes, and agonizingly slow build times. The impending end-of-life for JSS forces a complex replatforming to Next.js App Router and Content SDK.",
      solution: "Stop fighting your infrastructure. We provide Flexible Managed Services to offload your maintenance, handle Docker troubleshooting, and manage your CI/CD pipelines. Our teams execute the heavy architectural lifting from JSS to the modern Content SDK.",
      bullets: ["Managed Docker & CI/CD", "JSS → Next.js Content SDK migration", "24/7 infrastructure support", "Architecture consultancy"],
    },
  };

  const c = content[active];

  return (
    <section id="solutions" style={{ background: "#F7F5F0", padding: "96px 32px" }}>
      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto", opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(28px)", transition: "all 0.65s ease" }}>

        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p className="label-caps" style={{ marginBottom: 14 }}>Tailored Perspectives</p>
          <h2 className="display" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: "#1A1A1A", maxWidth: 640, margin: "0 auto" }}>
            Select your role to see how we solve your biggest digital roadblocks
          </h2>
        </div>

        {/* Tab bar */}
        <div style={{ borderBottom: "1px solid #E2E0DA", display: "flex", justifyContent: "center", gap: 4, marginBottom: 48, overflowX: "auto" }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActive(tab.id)}
              className={`tab-btn${active === tab.id ? " active" : ""}`}
              style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.short}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div key={active} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, animation: "fadeUp 0.4s ease" }}
          className="flex flex-col md:grid">
          {/* Challenge */}
          <div style={{ background: "#fff", border: "1px solid #E2E0DA", borderRadius: 6, padding: 40 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 999, background: "#FEF2F2", border: "1px solid #FECACA", marginBottom: 20 }}>
              <Shield size={12} color="#DC2626" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.7rem", color: "#DC2626", letterSpacing: "0.08em", textTransform: "uppercase" }}>The Challenge</span>
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "#6B7280", lineHeight: 1.75 }}>{c.challenge}</p>
          </div>

          {/* Solution */}
          <div style={{ background: "#EEF3FF", border: "1px solid #BDD0FB", borderRadius: 6, padding: 40 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 999, background: "#DBEAFE", border: "1px solid #93C5FD", marginBottom: 20 }}>
              <CheckCircle2 size={12} color="#1C4ED8" />
              <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.7rem", color: "#1C4ED8", letterSpacing: "0.08em", textTransform: "uppercase" }}>The Sourceved Solution</span>
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "#3D3D3D", lineHeight: 1.75, marginBottom: 24 }}>{c.solution}</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {c.bullets.map(b => (
                <li key={b} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", color: "#1A1A1A", fontWeight: 500 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#1C4ED8", flexShrink: 0 }} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────
function Services() {
  const { ref, inView } = useInView();
  const services = [
    {
      icon: <BarChart3 size={22} />, tag: "Free Offering", tagColor: "#1C4ED8",
      title: "Complimentary Sitecore & CMS Audit",
      desc: "Our experts conduct a deep-dive analysis of your infrastructure, codebase, and marketing utilization to provide a clear, unbiased roadmap for modernization. No guesswork — just data-driven strategy.",
    },
    {
      icon: <TrendingUp size={22} />, tag: "Flagship Service", tagColor: "#7C3AED",
      title: "40% Cost-Efficient Sitecore Upgrades",
      desc: "Our proprietary migration accelerators and automated content synchronization tools drastically compress timelines and reduce manual coding effort — delivering modernization at a fraction of the traditional cost.",
    },
    {
      icon: <Clock size={22} />, tag: "Always-On", tagColor: "#059669",
      title: "Flexible Managed Services",
      desc: "Proactive security patching, performance optimization, and 24/7 dedicated IT experts ensure your platform remains stable, secure, and fast — navigating the June 2026 extended support phase without disruption.",
    },
    {
      icon: <Layers size={22} />, tag: "Multi-Platform", tagColor: "#D97706",
      title: "Agnostic Multi-CMS Expertise",
      desc: "We fit the platform to your business, not the other way around. Certified experts in Optimizely, Umbraco, Adobe Experience Manager, Kentico, Drupal, and WordPress at your service.",
    },
  ];

  return (
    <section id="services" style={{ background: "#fff", padding: "96px 32px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(28px)", transition: "all 0.65s ease" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 56 }} className="md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label-caps" style={{ marginBottom: 14 }}>What We Do</p>
              <h2 className="display" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: "#1A1A1A", maxWidth: 520 }}>
                Tailored solutions to navigate the complex digital experience landscape.
              </h2>
            </div>
            <a href="#contact" className="btn-outline" style={{ alignSelf: "flex-start" }}>
              Talk to an Expert <ArrowRight size={14} />
            </a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {services.map((s, i) => (
              <div key={s.title} className="service-card" style={{ animationDelay: `${i * 0.08}s` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 6, background: "#EEF3FF", display: "flex", alignItems: "center", justifyContent: "center", color: "#1C4ED8" }}>
                    {s.icon}
                  </div>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", padding: "4px 10px", borderRadius: 999, background: `${s.tagColor}12`, color: s.tagColor, border: `1px solid ${s.tagColor}30` }}>
                    {s.tag}
                  </span>
                </div>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: "1.1rem", color: "#1A1A1A", marginBottom: 12, letterSpacing: "-0.01em", lineHeight: 1.3 }}>{s.title}</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#6B7280", lineHeight: 1.7 }}>{s.desc}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 20, color: "#1C4ED8", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.82rem" }}>
                  Learn More <ChevronRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Stats ────────────────────────────────────────────────────────────────────
function Stats() {
  const { ref, inView } = useInView();
  const stats = [
    { v: "150+", l: "Enterprise CMS Projects Delivered", icon: <CheckCircle2 size={18} /> },
    { v: "40%", l: "Average Cost Reduction vs. Traditional Agencies", icon: <TrendingUp size={18} /> },
    { v: "90%", l: "Faster Campaign Launch After Modernization", icon: <Zap size={18} /> },
    { v: "24/7", l: "Dedicated Managed Services & Support Coverage", icon: <Clock size={18} /> },
  ];

  return (
    <section style={{ background: "#1C4ED8", padding: "80px 32px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48, opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(20px)", transition: "all 0.65s ease" }}>
          {stats.map(s => (
            <div key={s.l} style={{ textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", color: "rgba(255,255,255,0.6)", marginBottom: 12 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 800, fontSize: "clamp(2.4rem, 4vw, 3.2rem)", color: "#fff", lineHeight: 1, letterSpacing: "-0.03em", marginBottom: 8 }}>{s.v}</div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.5 }}>{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Case Studies ─────────────────────────────────────────────────────────────
function CaseStudies() {
  const { ref, inView } = useInView();

  const cases = [
    {
      name: "Toastmasters International",
      img: "https://sourceved.com/wp-content/uploads/2024/08/toastmasters-international.png",
      tag: "Sitecore",
      tagColor: "#1C4ED8",
      summary: "Upgraded Sitecore 8.2 → 10.3 in 4 months. Implemented SSO, ERP integration, and marketing automation for this globally recognized nonprofit with 300,000+ members.",
      results: ["Sitecore 8.2 → 10.3 in 4 months", "SSO across legacy commerce", "D365 ERP integration", "24/7 Managed Services"],
      link: "https://sourceved.com/portfolio-items/toastmasters-international/",
    },
    {
      name: "AACN",
      img: "https://sourceved.com/wp-content/uploads/2025/03/aacn.png",
      tag: "Sitecore",
      tagColor: "#1C4ED8",
      summary: "Implemented Sitecore CMS and Apache Solr global search for the world's largest specialty nursing organization, dramatically improving content management and membership workflows.",
      results: ["Sitecore CMS implementation", "Apache Solr global search", "Custom mail delivery service", "Voucher purchase optimization"],
      link: "https://sourceved.com/portfolio-items/aacn/",
    },
    {
      name: "Anritsu",
      img: "https://sourceved.com/wp-content/uploads/2025/03/anritsu.png",
      tag: "Sitecore",
      tagColor: "#1C4ED8",
      summary: "Seamless Sitecore 8 → 10 upgrade for a global telecom leader. Resolved API deprecations, integrated Microsoft Dynamics 365, Azure B2C auth, and optimized post-upgrade performance.",
      results: ["Sitecore 8 → 10 full upgrade", "MS Dynamics 365 integration", "Azure B2C authentication", "Faster page load times"],
      link: "https://sourceved.com/portfolio-items/anritsu/",
    },
    {
      name: "USA Based Digital Agency",
      img: "https://sourceved.com/wp-content/uploads/2024/08/usa-digital-agency.png",
      tag: "Sitecore",
      tagColor: "#1C4ED8",
      summary: "Built a comprehensive Sitecore portal with multi-site support, Email Campaign Manager, and advanced analytics for a leading US digital agency to showcase their expertise.",
      results: ["Multi-site Sitecore portal", "Email Campaign Manager", "Sitecore Marketing Manager", "Web analytics & SEO"],
      link: "https://sourceved.com/portfolio-items/usa-digital-agency/",
    },
    {
      name: "LoyaltyBuild",
      img: "https://sourceved.com/wp-content/uploads/2020/12/hotel-booking-website.png",
      tag: "Web Platform",
      tagColor: "#059669",
      summary: "Built a full-featured B2B/B2C hotel reservation portal for an Ireland-based company covering 10,000+ hotels across Europe & UK, with rules-based booking engine and dynamic pricing.",
      results: ["10,000+ hotels across EU/UK", "B2B & B2C reservation portal", "Rules-based search engine", "Dynamic pricing & promotions"],
      link: "https://sourceved.com/portfolio-items/hotel-room-reservation/",
    },
    {
      name: "Find My Curry",
      img: "https://sourceved.com/wp-content/uploads/2024/08/find-my-curry-portal.png",
      tag: "Web Design",
      tagColor: "#D97706",
      summary: "Designed and built a restaurant discovery portal helping users find South Asian cuisine nearby, with rich search, content management, and responsive design.",
      results: ["Restaurant discovery portal", "Rich content management", "Responsive web design", "Web analytics implementation"],
      link: "https://sourceved.com/portfolio-items/find-my-curry/",
    },
  ];

  return (
    <section id="case-studies" style={{ background: "#F7F5F0", padding: "96px 32px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(28px)", transition: "all 0.65s ease" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 56 }} className="md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label-caps" style={{ marginBottom: 14 }}>Real Results</p>
              <h2 className="display" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: "#1A1A1A", maxWidth: 500 }}>
                Case studies from enterprises that trusted Sourceved.
              </h2>
            </div>
            <a href="https://sourceved.com/case-studies/" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ alignSelf: "flex-start" }}>
              All Case Studies <ArrowUpRight size={14} />
            </a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {cases.map((c, i) => (
              <a key={c.name} href={c.link} target="_blank" rel="noopener noreferrer"
                className="case-card" style={{ textDecoration: "none", display: "block", animationDelay: `${i * 0.07}s` }}>
                {/* Image */}
                <div style={{ height: 200, overflow: "hidden", background: "#EEF0F5", position: "relative" }}>
                  <img src={c.img} alt={c.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                    onMouseEnter={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)")}
                    onMouseLeave={e => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")}
                    onError={e => { (e.currentTarget as HTMLImageElement).style.background = "#EEF0F5"; }}
                  />
                  <span style={{
                    position: "absolute", top: 12, left: 12,
                    fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase",
                    padding: "4px 10px", borderRadius: 999, background: "#fff", color: c.tagColor, border: `1px solid ${c.tagColor}30`,
                  }}>{c.tag}</span>
                </div>

                {/* Body */}
                <div style={{ padding: "28px 28px 24px" }}>
                  <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: "1.1rem", color: "#1A1A1A", marginBottom: 10, letterSpacing: "-0.01em" }}>{c.name}</h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.845rem", color: "#6B7280", lineHeight: 1.7, marginBottom: 20 }}>{c.summary}</p>

                  <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px", display: "flex", flexDirection: "column", gap: 7 }}>
                    {c.results.map(r => (
                      <li key={r} style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: "#3D3D3D" }}>
                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: c.tagColor, flexShrink: 0 }} />
                        {r}
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#1C4ED8", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.82rem" }}>
                    Read Case Study <ArrowUpRight size={13} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Why Sourceved ─────────────────────────────────────────────────────────────
function WhySourceved() {
  const { ref, inView } = useInView();
  const points = [
    { icon: <Shield size={18} />, title: "Vendor-Agnostic Approach", desc: "We recommend what's right for your business. If you need a different platform, we'll tell you — even if it's not what's most profitable for us." },
    { icon: <Users size={18} />, title: "Dedicated Expert Teams", desc: "No rotating freelancers. A consistent team of certified CMS architects who understand your platform and your business deeply." },
    { icon: <Code2 size={18} />, title: "Proprietary Accelerators", desc: "Internally developed migration tools compress delivery timelines by up to 60% vs. manual approaches." },
    { icon: <TrendingUp size={18} />, title: "Business-First Thinking", desc: "Every architectural decision is made through the lens of ROI, time-to-market, and total cost of ownership." },
    { icon: <Zap size={18} />, title: "Speed Without Compromise", desc: "Our accelerated delivery model is built on repeatable, battle-tested patterns from 150+ enterprise engagements." },
    { icon: <Clock size={18} />, title: "Long-Term Partnership", desc: "We don't just deliver and disappear. Our managed services model means we're invested in your platform's ongoing performance." },
  ];

  return (
    <section id="about" style={{ background: "#fff", padding: "96px 32px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(28px)", transition: "all 0.65s ease" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }} className="flex flex-col md:grid">
            <div>
              <p className="label-caps" style={{ marginBottom: 14 }}>Why Sourceved</p>
              <h2 className="display" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: "#1A1A1A", marginBottom: 24, lineHeight: 1.1 }}>
                We fit the platform to your business —{" "}
                <em style={{ fontStyle: "italic", color: "#1C4ED8" }}>not the other way around.</em>
              </h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "#6B7280", lineHeight: 1.75, marginBottom: 36, maxWidth: 440 }}>
                Too many agencies are platform-first. They push you into their preferred CMS regardless of fit. Sourceved starts with your business objectives, your team's capabilities, and your budget — then selects the technology.
              </p>
              <a href="#contact" className="btn-primary">
                Book a Strategy Call <ArrowRight size={16} />
              </a>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {points.map(p => (
                <div key={p.title} style={{ background: "#F7F5F0", border: "1px solid #E2E0DA", borderRadius: 6, padding: 24 }}>
                  <div style={{ color: "#1C4ED8", marginBottom: 12 }}>{p.icon}</div>
                  <h4 style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: "0.95rem", color: "#1A1A1A", marginBottom: 8, lineHeight: 1.3 }}>{p.title}</h4>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.81rem", color: "#6B7280", lineHeight: 1.65 }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({ name: "", email: "", challenge: "" });
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" style={{ background: "#EFEDE7", padding: "96px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(28px)", transition: "all 0.65s ease" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="flex flex-col md:grid">

            {/* Left */}
            <div>
              <p className="label-caps" style={{ marginBottom: 14 }}>Let's Talk</p>
              <h2 className="display" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: "#1A1A1A", marginBottom: 20 }}>
                Ready to escape legacy friction and{" "}
                <em style={{ fontStyle: "italic", color: "#1C4ED8" }}>accelerate your digital growth?</em>
              </h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "#6B7280", lineHeight: 1.75, marginBottom: 40 }}>
                Let's discuss your specific challenges and build a roadmap that makes sense for your budget and your team.
              </p>

              {/* Contact details */}
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {[
                  { label: "India", val: "+91 987-507-3041 | info@sourceved.com" },
                  { label: "USA", val: "+1 (512) 666-7904 | Warrenville, IL 60555" },
                ].map(({ label, val }) => (
                  <div key={label} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#1C4ED8", paddingTop: 2 }}>{label}</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#6B7280" }}>{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div>
              {submitted ? (
                <div style={{ background: "#fff", border: "1px solid #E2E0DA", borderRadius: 8, padding: 48, textAlign: "center" }}>
                  <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#EEF3FF", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                    <CheckCircle2 size={26} color="#1C4ED8" />
                  </div>
                  <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: "1.3rem", color: "#1A1A1A", marginBottom: 8 }}>You're on our radar.</h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: "#6B7280" }}>A CMS expert will reach out within 1 business day.</p>
                </div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }}
                  style={{ background: "#fff", border: "1px solid #E2E0DA", borderRadius: 8, padding: 40, display: "flex", flexDirection: "column", gap: 20 }}>

                  <div>
                    <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: "#3D3D3D", display: "block", marginBottom: 8 }}>Full Name *</label>
                    <input required type="text" placeholder="Jane Smith" value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })} className="form-input" />
                  </div>
                  <div>
                    <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: "#3D3D3D", display: "block", marginBottom: 8 }}>Work Email *</label>
                    <input required type="email" placeholder="jane@company.com" value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })} className="form-input" />
                  </div>
                  <div>
                    <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: "#3D3D3D", display: "block", marginBottom: 8 }}>Biggest Digital Challenge</label>
                    <select value={form.challenge} onChange={e => setForm({ ...form, challenge: e.target.value })}
                      className="form-input form-select" style={{ color: form.challenge ? "#1A1A1A" : "#b0b7c3" }}>
                      <option value="">Select your primary challenge…</option>
                      <option value="sitecore-upgrade">Sitecore upgrade / XM Cloud migration</option>
                      <option value="platform-migration">Migrate to a different CMS platform</option>
                      <option value="high-tco">High TCO / licensing costs</option>
                      <option value="authoring">Poor content authoring experience</option>
                      <option value="managed-services">Ongoing managed services / support</option>
                      <option value="jss">JSS → Next.js Content SDK migration</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "16px 24px", fontSize: "0.9rem" }}>
                    Talk to Our CMS Experts <ArrowRight size={17} />
                  </button>
                  <p style={{ textAlign: "center", fontFamily: "'Inter', sans-serif", fontSize: "0.74rem", color: "#b0b7c3" }}>No spam. No obligation. Just honest advice.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "#1A1A1A", padding: "64px 32px 36px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 48, marginBottom: 48 }} className="flex flex-col md:grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 30, height: 30, borderRadius: 4, background: "#1C4ED8", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Layers size={14} color="#fff" />
              </div>
              <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: "1.1rem", color: "#fff" }}>Sourceved</span>
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "#6B7280", lineHeight: 1.7, maxWidth: 300 }}>
              Enterprise CMS modernization specialists. Sitecore, Optimizely, Umbraco, Kentico, Drupal &amp; WordPress.
            </p>
            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 6 }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", color: "#6B7280" }}>📍 Ahmedabad, Gujarat, India</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", color: "#6B7280" }}>📍 Warrenville, IL 60555, USA</p>
            </div>
          </div>

          <div>
            <h5 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.72rem", color: "#6B7280", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>Services</h5>
            {["CMS Audit", "Sitecore Upgrades", "Platform Migration", "Managed Services", "Headless CMS"].map(item => (
              <a key={item} href="#services" style={{ display: "block", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "#9CA3AF", textDecoration: "none", marginBottom: 10, transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "#9CA3AF")}>{item}</a>
            ))}
          </div>

          <div>
            <h5 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.72rem", color: "#6B7280", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>Company</h5>
            {["About Us", "Case Studies", "Careers", "Blog", "Contact"].map(item => (
              <a key={item} href={item === "Case Studies" ? "https://sourceved.com/case-studies/" : "#"} style={{ display: "block", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "#9CA3AF", textDecoration: "none", marginBottom: 10, transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "#9CA3AF")}>{item}</a>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid #2D2D2D", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", color: "#4B5563" }}>© 2025 Sourceved Technologies Pvt. Ltd. All rights reserved.</p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", color: "#4B5563" }}>info@sourceved.com</p>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function IndexPage() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <TrustBar />
      <RoleTabs />
      <Services />
      <Stats />
      <CaseStudies />
      <WhySourceved />
      <Contact />
      <Footer />
    </div>
  );
}
