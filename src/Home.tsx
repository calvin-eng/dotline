import { imageAssets } from "./imageAssets";
import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Icon } from "./components/Icon";
import { ContactForm } from "./components/ContactForm";
import { AssetImage } from "./components/AssetImage";

const { aboutBg, logo, uIndustrial, uBungalow, uVillaModern, uVillaExec, uSilos, uCommercial, uBungalow2, uApartment, uVillaBrick, heroTower, calrixLogo, healthSafety, pImg9, pImg15, pImg25, pImg13, pImg14, pProj3, pProj4, pProj6, wa1, wa2, wa3, wa4, wa5, wa6, wa7, wa8, wa9, wa0, silo1, silo2, silo3, int1, int2 } = imageAssets;


/** Cross-fading image slideshow */
function AltImage({ srcs, alt, className, imgClassName, interval = 4500, overlay }: { srcs: (string | undefined)[]; alt: string; className?: string; imgClassName?: string; interval?: number; overlay?: React.ReactNode }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (srcs.length < 2) return;
    const id = setInterval(() => setI(v => (v + 1) % srcs.length), interval);
    return () => clearInterval(id);
  }, [srcs.length, interval]);
  return (
    <div className={className}>
      {srcs.map((s, idx) => (
        <AssetImage key={idx} src={s} alt={idx === 0 ? alt : ""} aria-hidden={idx !== 0} loading={idx === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out ${imgClassName ?? "object-cover"} ${idx === i ? "opacity-100" : "opacity-0"}`} />
      ))}
      {overlay}
    </div>
  );
}

/** The photograph and logo share a bounded space beside the hero copy. */
function HeroVisual() {
  const [showLogo, setShowLogo] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setShowLogo(v => !v), 5500);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="hero-visual">
      <AssetImage
        src={heroTower.url}
        alt="Dotline International Contractors flagship multi-storey tower"
        className={`hero-photo ${showLogo ? "is-hidden" : ""}`}
      />
      <AssetImage
        src={logo.url}
        alt=""
        aria-hidden="true"
        className={`hero-logo ${showLogo ? "" : "is-hidden"}`}
      />
    </div>
  );
}






// Real client-supplied project photos (CDN)





































const PROJECTS = [
  { img: pProj4.url, title: "7-Storey Residential Apartment Tower", cat: "Apartments", location: "Dar es Salaam" },
  { img: pImg25.url, title: "Three-Storey Apartment Block", cat: "Apartments", location: "Dar es Salaam" },
  { img: uApartment.url, title: "Multi-Storey Apartment Block", cat: "Apartments", location: "Dar es Salaam" },
  { img: wa2.url, title: "Three-Storey Residential Apartments", cat: "Apartments", location: "Mbeya" },
  { img: wa3.url, title: "Premium Apartment Complex", cat: "Apartments", location: "Dar es Salaam" },
  { img: uCommercial.url, title: "Commercial High-Rise & Bank Branch", cat: "Commercial Buildings", location: "Dar es Salaam" },
  { img: pImg13.url, title: "Dotline Workshop & Steel Fabrication", cat: "Commercial Buildings", location: "Dar es Salaam" },
  { img: wa4.url, title: "Two-Storey Commercial Block", cat: "Commercial Buildings", location: "Dar es Salaam" },
  { img: wa8.url, title: "Retail & Shop-Front Construction", cat: "Commercial Buildings", location: "Dar es Salaam" },
  { img: wa9.url, title: "Small Commercial Outlet", cat: "Commercial Buildings", location: "Dar es Salaam" },
  { img: uVillaExec.url, title: "Executive Two-Storey Villa", cat: "Residential Buildings", location: "Tegeta Wazohill" },
  { img: uVillaModern.url, title: "Modern Multi-Storey Residence", cat: "Residential Buildings", location: "Dar es Salaam" },
  { img: pProj3.url, title: "Bungalow Renovation & Finishing", cat: "Residential Buildings", location: "Dar es Salaam" },
  { img: uBungalow.url, title: "Premium Bungalow Residence", cat: "Residential Buildings", location: "Dar es Salaam" },
  { img: uVillaBrick.url, title: "Contemporary Brick Villa", cat: "Residential Buildings", location: "Dar es Salaam" },
  { img: uBungalow2.url, title: "Family Bungalow Build", cat: "Residential Buildings", location: "Magomeni" },
  { img: wa1.url, title: "Modern Family Residence", cat: "Residential Buildings", location: "Mlandizi" },
  { img: wa5.url, title: "Contemporary Luxury Villa", cat: "Residential Buildings", location: "Dar es Salaam" },
  { img: uSilos.url, title: "Grain Silos Complex", cat: "Grain Silos", location: "Misenyi, Bukoba" },
  { img: silo1.url, title: "Concrete Grain Silo Cluster", cat: "Grain Silos", location: "Bukoba" },
  { img: silo2.url, title: "Silo Tower Construction Works", cat: "Grain Silos", location: "Misenyi" },
  { img: silo3.url, title: "Industrial Silo & Conveyor Complex", cat: "Grain Silos", location: "Bukoba" },
  { img: uIndustrial.url, title: "Grain Handling Logistics Yard", cat: "Grain Silos", location: "Dar es Salaam" },
  { img: pProj6.url, title: "CNG Compressor Station", cat: "Civil Works", location: "Dar es Salaam" },
  { img: pImg9.url, title: "CNG Compressor & Pipework Yard", cat: "Civil Works", location: "Dar es Salaam" },
  { img: wa0.url, title: "Reinforced Slab & Column Works", cat: "Civil Works", location: "Dar es Salaam" },
  { img: wa6.url, title: "Foundation Excavation & Substructure", cat: "Civil Works", location: "Dar es Salaam" },
  { img: wa7.url, title: "Swimming Pool & Hardscape Works", cat: "Civil Works", location: "Dodoma" },
  { img: pImg14.url, title: "Bespoke Hardwood Gate & Joinery", cat: "Interior & Finishing", location: "Dar es Salaam" },
  { img: pImg15.url, title: "Custom Pergola & Outdoor Carpentry", cat: "Interior & Finishing", location: "Dar es Salaam" },
  { img: int1.url, title: "Open-Plan Villa Interior", cat: "Interior & Finishing", location: "Dar es Salaam" },
  { img: int2.url, title: "Master Bedroom & Walk-in Wardrobes", cat: "Interior & Finishing", location: "Dar es Salaam" },
];

const CATEGORIES = ["All", "Residential Buildings", "Commercial Buildings", "Apartments", "Grain Silos", "Civil Works", "Interior & Finishing"];


const SERVICES = [
  { icon: "compass", title: "Design & Build", desc: "End-to-end architectural design and turnkey construction delivery with AutoCAD and ArchiCAD precision." },
  { icon: "tower", title: "Multi-Storey Buildings", desc: "High-rise structural engineering with modern shoring systems and rigorous quality control." },
  { icon: "basement", title: "Basement Construction", desc: "Specialist deep-excavation, retaining systems and waterproofed substructure works." },
  { icon: "building", title: "Residential Apartments", desc: "Premium apartment blocks engineered for comfort, durability and long-term investment value." },
  { icon: "interior", title: "Interior Design", desc: "Refined interior architecture, finishes and bespoke joinery for residential and corporate clients." },
  { icon: "landscape", title: "Landscaping", desc: "Hardscape, softscape and site development that elevates every completed project." },
  { icon: "wrench", title: "Maintenance Works", desc: "Planned and reactive building maintenance backed by qualified technical teams." },
  { icon: "cog", title: "Rehabilitation Works", desc: "Structural rehabilitation, retrofit and refurbishment of existing assets." },
];

const WHY = [
  { icon: "engineer", title: "Qualified Engineers", desc: "Registered civil and structural engineers leading every project." },
  { icon: "compass", title: "Architects", desc: "Registered architects delivering refined, code-compliant designs." },
  { icon: "cog", title: "Quantity Surveyors", desc: "Transparent costing, value engineering and budget discipline." },
  { icon: "factory", title: "Modern Technology", desc: "AutoCAD, ArchiCAD and Microsoft Project drive precision and control." },
  { icon: "check", title: "Quality Assurance", desc: "ISO-aligned quality management with TBS certification." },
  { icon: "shield", title: "Safety Standards", desc: "Dedicated HSE department and continuous on-site OHS training." },
  { icon: "globe", title: "Nationwide Operations", desc: "Active in Dar es Salaam, Mwanza, Bukoba and beyond." },
  { icon: "star", title: "Proven Reliability", desc: "Trusted by private investors, institutions and developers." },
];

const TEAM = [
  { name: "William John Chalo", role: "Managing Director", qual: "BSc Architecture · Registered Architect", years: 10 },
  { name: "Elvis Mduma", role: "Technical Director", qual: "BSc Civil Engineer · Registered Civil Engineer", years: 10 },
  { name: "Charles Damian Kabeya", role: "Chief Land Surveyor", qual: "BSc Land Survey", years: 10 },
  { name: "Calvin Samson Mugwesa", role: "Chief Software Engineer", qual: "BSc Computer Science", years: 5 },
];

const OPERATIONAL_AREAS = ["Dar es Salaam", "Mwanza", "Bukoba", "Mlandizi", "Misenyi", "Arusha", "Dodoma", "Mbeya"];

export default function Home() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.cat === filter);

  return (
    <div id="top" className="bg-background text-foreground">
      <Navbar />
      {/* HERO */}
      <section className="hero-section text-white">
        <div className="hero-inner container-px mx-auto max-w-7xl">
          <div className="hero-layout">
          <div className="hero-copy">
            <span className="kicker hero-kicker">
              <span className="gold-rule" />
              EST. 2020 · DAR ES SALAAM, TANZANIA
            </span>
            <h1 className="hero-title font-display">
              Building Tanzania's<br />
              <span className="gold-text italic">Future Skyline.</span>
            </h1>
            <p className="hero-description">
              Dotline International Contractors Ltd is a premium Tanzanian construction firm delivering integrated building, civil and design-build solutions for institutions, investors and developers.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn-gold btn-gold-hover">Request a Quote <Icon name="arrow-right" className="h-4 w-4" /></a>
              <a href="#projects" className="btn-outline-light btn-outline-light-hover">View Projects</a>
              <a href="#contact" className="btn-outline-light btn-outline-light-hover">Contact Us</a>
            </div>
          </div>
          <HeroVisual />
          </div>

          <div className="hero-stats">
            {[
              { k: "5+", v: "Years Building" },
              { k: "16+", v: "Delivered Projects" },
              { k: "CRB V", v: "Class V Registered" },
              { k: "ISO", v: "Quality Aligned" },
            ].map(s => (
              <div key={s.v} className="hero-stat">
                <div className="font-display text-3xl text-[var(--gold)] font-semibold">{s.k}</div>
                <div className="text-xs uppercase tracking-[0.18em] text-white/70 mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-y bg-background">
        <div className="container-px mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <AltImage
              srcs={[aboutBg.url, wa3.url, uVillaExec.url, pProj4.url, wa5.url]}
              alt="Commercial project by Dotline International Contractors"
              imgClassName="object-contain"
              className="relative z-10 w-full aspect-[4/5] overflow-hidden shadow-[var(--shadow-elegant)]"
              interval={4500}
            />
            <div className="absolute -bottom-6 -right-6 w-2/3 aspect-square border-2 border-[var(--gold)] -z-0 hidden md:block" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[var(--gradient-gold)] -z-0 hidden md:block" />
          </div>
          <div>
            <span className="kicker"><span className="gold-rule" />About the Firm</span>
            <h2 className="mt-5 font-display text-4xl md:text-5xl leading-tight">
              A dynamic Tanzanian construction firm built on <span className="gold-text">excellence, quality and stability.</span>
            </h2>
            <div className="mt-6 space-y-5 text-muted-foreground text-[15px] leading-relaxed">
              <p>
                <strong className="text-foreground">Dotline International Contractors Limited</strong> was established in 2020 under all legal and regulatory frameworks governing the construction industry in Tanzania. We have built a strong reputation for excellence, quality, stability and innovative leadership in building works — and we obediently conform to ISO specifications with certification from relevant authorities including TBS.
              </p>
              <p>
                With a team of highly qualified engineers, architects, quantity surveyors, technicians and artisans, DOTLINE INT.CO delivers integrated solutions that help clients minimize costs, enhance productivity and remain competitive.
              </p>
              <p>
                We embrace modern technology through our well-equipped <strong className="text-foreground">Plant & Equipment Technology (PET)</strong> department and advanced design tools — AutoCAD, ArchiCAD and Microsoft Project — to monitor and deliver every project to specification.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-8">
              <div>
                <div className="font-display text-3xl text-[var(--charcoal)] font-semibold">Vision</div>
                <p className="text-sm text-muted-foreground mt-2">To be the most trusted integrated construction partner in East Africa.</p>
              </div>
              <div>
                <div className="font-display text-3xl text-[var(--charcoal)] font-semibold">Mission</div>
                <p className="text-sm text-muted-foreground mt-2">Deliver value-driven building and civil engineering services on time, every time.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section-y bg-[var(--bone)]">
        <div className="container-px mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="kicker"><span className="gold-rule" />Why Dotline</span>
            <h2 className="mt-5 font-display text-4xl md:text-5xl">
              Eight reasons clients choose us for <span className="gold-text">major contracts.</span>
            </h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {WHY.map(w => (
              <div key={w.title} className="bg-white p-8 hover:bg-[var(--ink)] hover:text-white transition-colors duration-500 group">
                <div className="text-[var(--gold)] group-hover:scale-110 transition-transform"><Icon name={w.icon} className="h-9 w-9" /></div>
                <h3 className="mt-5 font-display text-xl font-semibold">{w.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground group-hover:text-white/75 leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-y bg-background">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <span className="kicker"><span className="gold-rule" />Our Services</span>
              <h2 className="mt-5 font-display text-4xl md:text-5xl">
                Integrated construction solutions, <span className="gold-text">end to end.</span>
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md">
              From concept design to handover, we manage every phase under one accountable team.
            </p>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s, i) => (
              <article key={s.title} className="card-premium card-premium-hover group relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--gradient-gold)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                <div className="text-[var(--gold)]"><Icon name={s.icon} className="h-10 w-10" /></div>
                <div className="mt-6 text-xs text-muted-foreground font-medium tracking-[0.2em]">0{i + 1}</div>
                <h3 className="mt-2 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OPERATIONAL AREAS */}
      <section className="section-y relative overflow-hidden text-white" style={{ background: "var(--gradient-dark)" }}>
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="container-px mx-auto max-w-7xl relative">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="kicker"><span className="gold-rule" />Operational Coverage</span>
              <h2 className="mt-5 font-display text-4xl md:text-5xl">
                Nationwide reach. <span className="gold-text">Local expertise.</span>
              </h2>
              <p className="mt-6 text-white/75 leading-relaxed max-w-lg">
                Dotline is well-organized with dynamic team work and a mobile task force that enables us to operate across Tanzania — serving land development, commercial, residential and civil construction markets, with the capacity to extend across borders.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                {OPERATIONAL_AREAS.map(a => (
                  <span key={a} className="inline-flex items-center gap-2 border border-white/15 px-4 py-2 text-sm hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors">
                    <Icon name="pin" className="h-3.5 w-3.5" /> {a}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative aspect-square max-w-md mx-auto w-full">
              <div className="absolute inset-0 rounded-full border border-[var(--gold)]/30 animate-float" />
              <div className="absolute inset-8 rounded-full border border-[var(--gold)]/20" />
              <div className="absolute inset-16 rounded-full border border-[var(--gold)]/10" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <Icon name="globe" className="h-20 w-20 text-[var(--gold)] mx-auto" />
                  <div className="mt-4 font-display text-2xl">Tanzania &<br/>East Africa</div>
                </div>
              </div>
              {OPERATIONAL_AREAS.slice(0, 6).map((a, i) => {
                const angle = (i * 60 * Math.PI) / 180;
                const x = 50 + 42 * Math.cos(angle);
                const y = 50 + 42 * Math.sin(angle);
                return (
                  <div key={a} className="absolute -translate-x-1/2 -translate-y-1/2 text-xs bg-[var(--gold)] text-[var(--ink)] px-2 py-1 font-semibold" style={{ left: `${x}%`, top: `${y}%` }}>
                    {a}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* HEALTH & SAFETY */}
      <section className="section-y bg-background">
        <div className="container-px mx-auto max-w-7xl grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden">
              <AltImage
                srcs={[healthSafety.url, wa6.url, uIndustrial.url, silo2.url, pImg13.url]}
                alt="Dotline worker in full PPE on a live construction site"
                imgClassName="object-contain"
                className="absolute inset-0 h-full w-full"
                interval={5000}
              />
              <div className="absolute inset-0 bg-[var(--ink)]/30" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <Icon name="shield" className="h-12 w-12 text-[var(--gold)]" />
                <div className="mt-3 font-display text-3xl">Safety First.<br/>Always.</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <span className="kicker"><span className="gold-rule" />Health & Safety</span>
            <h2 className="mt-5 font-display text-4xl md:text-5xl">
              Occupational Health and Safety is <span className="gold-text">our first priority.</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              We are committed to providing a safe and healthy working environment for all our employees, subcontractors and the public. Dotline has an established Health, Safety and Environmental Department whose objective is to provide support in all aspects of HSE related to field and administrative operations.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                "Risk assessment & safe work procedures",
                "Job observation program",
                "Site alertness training",
                "Critical HSE topic workshops",
                "PPE compliance & monitoring",
                "Incident reporting & review",
              ].map(item => (
                <div key={item} className="flex items-start gap-3 border-l-2 border-[var(--gold)] pl-4 py-1">
                  <Icon name="check" className="h-5 w-5 text-[var(--gold)] shrink-0 mt-0.5" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INNOVATION */}
      <section id="innovation" className="section-y bg-[var(--bone)]">
        <div className="container-px mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="kicker"><span className="gold-rule" />Innovation & Technology</span>
            <h2 className="mt-5 font-display text-4xl md:text-5xl">
              Our advantage is <span className="gold-text">engineered.</span>
            </h2>
            <p className="mt-6 text-muted-foreground">Modern plant, integrated software and engineered shoring systems give every project a measurable edge.</p>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {[
              { icon: "factory", title: "Plant Equipment & Technology", desc: "An extensive network of sophisticated plants and machinery employing the latest construction technologies, managed by our dedicated PET department." },
              { icon: "check", title: "Quality Control", desc: "Integrated quality management across the Engineering and Technical groups — ensuring specification compliance from foundation to finishes." },
              { icon: "tower", title: "Load & Support Shoring", desc: "An innovative shoring system reducing erection time and the risk of working at heights — a hallmark of our high-rise capability." },
            ].map(card => (
              <article key={card.title} className="bg-[var(--ink)] text-white p-10 group relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[var(--gold)]/10 group-hover:bg-[var(--gold)]/20 transition-colors" />
                <Icon name={card.icon} className="h-10 w-10 text-[var(--gold)] relative" />
                <h3 className="mt-6 font-display text-2xl">{card.title}</h3>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">{card.desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-border pt-8">
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Trusted Software Stack</span>
            {["AutoCAD", "ArchiCAD", "Microsoft Project", "ISO Aligned", "TBS Certified"].map(t => (
              <span key={t} className="font-display text-2xl text-[var(--charcoal)]/80">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP TEAM */}
      <section id="team" className="section-y bg-background">
        <div className="container-px mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="kicker"><span className="gold-rule" />Leadership</span>
            <h2 className="mt-5 font-display text-4xl md:text-5xl">
              The directors steering <span className="gold-text">every project.</span>
            </h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map(t => (
              <article key={t.name} className="group relative bg-white border border-border overflow-hidden">
                <div className="aspect-[3/4] bg-[var(--gradient-dark)] relative grid place-items-center text-white overflow-hidden">
                  <span className="font-display text-7xl text-[var(--gold)]/30 group-hover:text-[var(--gold)]/50 transition-colors">{t.name.split(" ").map(n => n[0]).slice(0,2).join("")}</span>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,oklch(0.78_0.13_86/0.25),transparent_60%)]" />
                </div>
                <div className="p-6 border-t-2 border-[var(--gold)]">
                  <div className="text-xs uppercase tracking-[0.2em] text-[var(--gold)] font-semibold">{t.role}</div>
                  <h3 className="mt-2 font-display text-xl font-semibold">{t.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t.qual}</p>
                  <div className="mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
                    <span className="text-[var(--charcoal)] font-semibold">{t.years} yrs</span> · industry experience
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMPANY STRUCTURE */}
      <section className="section-y corporate-dark text-white">
        <div className="container-px mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="kicker"><span className="gold-rule" />Company Structure</span>
            <h2 className="mt-5 font-display text-4xl md:text-5xl">
              Six functional areas. <span className="gold-text">One accountable team.</span>
            </h2>
            <p className="mt-6 text-white/70">All departments provide service and support within a team environment that allows us to meet our objectives consistently.</p>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
            {[
              "Finance & Administration",
              "Human Resources",
              "Contract, Planning & Tendering",
              "Technical & Operations",
              "Plants, Equipment & Technology",
              "Health, Safety & Environment",
            ].map((d, i) => (
              <div key={d} className="bg-[var(--ink)] p-8 hover:bg-[oklch(0.18_0.005_270)] transition-colors">
                <div className="text-[var(--gold)] font-display text-3xl">0{i + 1}</div>
                <h3 className="mt-3 font-display text-xl">{d}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS PORTFOLIO */}
      <section id="projects" className="section-y bg-background">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-2xl">
              <span className="kicker"><span className="gold-rule" />Project Portfolio</span>
              <h2 className="mt-5 font-display text-4xl md:text-5xl">
                Built across Tanzania. <span className="gold-text">Designed to endure.</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`text-xs uppercase tracking-[0.18em] px-4 py-2.5 border transition-colors ${
                    filter === c
                      ? "bg-[var(--ink)] text-white border-[var(--ink)]"
                      : "border-border text-muted-foreground hover:border-[var(--gold)] hover:text-[var(--charcoal)]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(p => (
              <article key={p.title} className="group relative overflow-hidden bg-[var(--ink)] aspect-[4/5]">
                <AssetImage src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-[var(--ink)]/30 to-transparent opacity-90" />
                <div className="absolute inset-0 ring-0 ring-[var(--gold)] group-hover:ring-2 transition-all duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform">
                  <span className="inline-block text-[10px] uppercase tracking-[0.25em] text-[var(--gold)] font-semibold border border-[var(--gold)]/40 px-2 py-1">{p.cat}</span>
                  <h3 className="mt-3 font-display text-xl leading-tight">{p.title}</h3>
                  <div className="mt-1 text-xs text-white/70 flex items-center gap-1.5">
                    <Icon name="pin" className="h-3 w-3" /> {p.location}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REGISTRATION & CERTIFICATIONS */}
      <section className="section-y bg-[var(--bone)]">
        <div className="container-px mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="kicker"><span className="gold-rule" />Registration & Compliance</span>
            <h2 className="mt-5 font-display text-4xl md:text-5xl">
              Fully registered. <span className="gold-text">Fully accountable.</span>
            </h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {[
              { label: "Certificate of Incorporation", value: "No. 138847233", sub: "Registered 24th Feb 2019, Dar es Salaam" },
              { label: "CRB Registration (Building)", value: "B5/1348/10/2020", sub: "Class V — Building Works" },
              { label: "TIN", value: "138-847-233", sub: "Tanzania Revenue Authority" },
              { label: "VAT", value: "40-042714-Z", sub: "Registered for VAT under Act No. 10 of 2014" },
              { label: "License (Building)", value: "No. 3662831", sub: "Issued under Tanzanian construction law" },
              { label: "Standards", value: "ISO Aligned", sub: "Quality management framework" },
              { label: "Certification", value: "TBS Certified", sub: "Tanzania Bureau of Standards" },
              { label: "CRB Member", value: "Contractors Registration Board", sub: "Active in CRB workshops & seminars" },
            ].map(c => (
              <div key={c.label} className="bg-white p-6">
                <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground font-semibold">{c.label}</div>
                <div className="mt-2 font-display text-xl text-[var(--charcoal)] font-semibold">{c.value}</div>
                <div className="mt-2 text-xs text-muted-foreground leading-relaxed">{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative section-y text-white overflow-hidden" style={{ background: "var(--gradient-dark)" }}>
        {/* Background construction image faded */}
        <div className="absolute inset-0 opacity-[0.08]">
          <AssetImage src={heroTower.url} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.78_0.13_86/0.18),transparent_55%)]" />
        <div className="absolute -top-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)]/60 to-transparent" />

        <div className="container-px mx-auto max-w-7xl relative">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="kicker justify-center"><span className="gold-rule" />Get In Touch<span className="gold-rule" /></span>
            <h2 className="mt-6 font-display text-4xl md:text-6xl leading-[1.05]">
              Let's build something <span className="gold-text italic">remarkable.</span>
            </h2>
            <p className="mt-6 text-white/65 leading-relaxed">
              Whether you're an institution, investor or developer — our team is ready to discuss your next project, anywhere in Tanzania.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Left contact cards */}
            <div className="lg:col-span-4 space-y-4">
              {[
                { icon: "phone", label: "Call us directly", value: "+255 769 222 322", href: "tel:+255769222322" },
                { icon: "mail", label: "Email our team", value: "info@dotline.com", href: "mailto:info@dotline.com" },
                { icon: "pin", label: "Visit our office", value: "1st Floor, Mwenge Tower\nOpp. Mlimani City, Dar es Salaam" },
              ].map((c) => {
                const Tag: any = c.href ? "a" : "div";
                return (
                  <Tag key={c.label} href={c.href} className="group relative block bg-white/[0.04] border border-white/10 hover:border-[var(--gold)]/60 hover:bg-white/[0.07] transition-all p-6 backdrop-blur-sm">
                    <div className="absolute top-0 left-0 w-1 h-0 bg-[var(--gradient-gold)] group-hover:h-full transition-all duration-500" />
                    <div className="flex items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center bg-[var(--gold)]/10 text-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-[var(--ink)] transition-colors">
                        <Icon name={c.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.25em] text-white/45 font-semibold">{c.label}</div>
                        <div className="mt-2 font-display text-lg leading-snug whitespace-pre-line">{c.value}</div>
                      </div>
                    </div>
                  </Tag>
                );
              })}

              <a href="https://wa.me/255658290080" target="_blank" rel="noopener" className="group relative flex items-center justify-between gap-4 bg-[#25D366] hover:bg-[#1ebe5d] transition-colors px-6 py-5 text-white">
                <div className="flex items-center gap-3">
                  <Icon name="whatsapp" className="h-6 w-6" />
                  <div>
                    <div className="font-display text-base font-semibold">Chat on WhatsApp</div>
                    <div className="text-[11px] text-white/85">Instant reply during business hours</div>
                  </div>
                </div>
                <Icon name="arrow-right" className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <div className="overflow-hidden border border-white/10 aspect-[4/3]">
                <iframe
                  title="Dotline Office Location"
                  src="https://www.google.com/maps?q=Mwenge+Tower+Mlimani+City+Dar+es+Salaam&output=embed"
                  className="w-full h-full grayscale-[60%] contrast-[1.05] opacity-90"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right form */}
            <div className="lg:col-span-8">
              <div className="relative bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-md">
                {/* Corner accents */}
                <span className="absolute -top-px -left-px w-10 h-10 border-t-2 border-l-2 border-[var(--gold)]" />
                <span className="absolute -top-px -right-px w-10 h-10 border-t-2 border-r-2 border-[var(--gold)]" />
                <span className="absolute -bottom-px -left-px w-10 h-10 border-b-2 border-l-2 border-[var(--gold)]" />
                <span className="absolute -bottom-px -right-px w-10 h-10 border-b-2 border-r-2 border-[var(--gold)]" />

                <div className="p-8 md:p-12">
                  <div className="flex items-center justify-between flex-wrap gap-3 border-b border-white/10 pb-6 mb-8">
                    <div>
                      <h3 className="font-display text-2xl md:text-3xl">Request a Quote</h3>
                      <p className="text-white/55 text-sm mt-1">Share your project brief — we respond within one business day.</p>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold)] border border-[var(--gold)]/40 px-3 py-1.5">Free Consultation</span>
                  </div>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white/70">
        <div className="container-px mx-auto max-w-7xl py-16 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center bg-[var(--gold)] overflow-hidden"><AssetImage src={logo.url} alt="Dotline" className="h-full w-full object-contain" /></span>
              <div>
                <div className="font-display text-xl text-white">DOTLINE</div>
                <div className="text-[10px] tracking-[0.3em] text-[var(--gold)]">INTERNATIONAL CONTRACTORS LTD</div>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed max-w-md">
              A premium Tanzanian construction firm delivering integrated building, civil and design-build solutions to government institutions, private investors, corporate clients and real-estate developers.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { name: "Instagram", icon: "instagram", href: "https://instagram.com/dotline_contractors" },
                { name: "WhatsApp", icon: "whatsapp", href: "https://wa.me/255658290080" },
                { name: "Call", icon: "phone", href: "tel:+255769222322" },
                { name: "Email", icon: "mail", href: "mailto:info@dotline.com" },
              ].map(s => (
                <a
                  key={s.name}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.name}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 hover:bg-[var(--gold)] hover:text-[var(--ink)] hover:border-[var(--gold)] transition-colors"
                >
                  <Icon name={s.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-[0.25em] text-[var(--gold)] font-semibold">Explore</div>
            <ul className="mt-5 space-y-3 text-sm">
              {["About", "Services", "Projects", "Leadership", "Innovation", "Contact"].map(l => (
                <li key={l}><a href={l === "Leadership" ? "#team" : `#${l.toLowerCase()}`} className="hover:text-[var(--gold)] transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <div className="text-xs uppercase tracking-[0.25em] text-[var(--gold)] font-semibold">Headquarters</div>
            <p className="mt-5 text-sm leading-relaxed">
              1st Floor, Mwenge Tower<br/>Opp. Mlimani City<br/>Dar es Salaam, Tanzania
            </p>
            <div className="mt-5 text-sm space-y-1">
              <div><a href="tel:+255769222322" className="hover:text-[var(--gold)]">+255 769 222 322</a></div>
              <div><a href="mailto:info@dotline.com" className="hover:text-[var(--gold)]">info@dotline.com</a></div>
            </div>

          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container-px mx-auto max-w-7xl py-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-xs text-white/50">
            <div>© 2026 DOTLINE INTERNATIONAL CONTRACTORS LTD. All Rights Reserved.</div>
            <div className="flex items-center gap-2.5 group">
              <span className="text-white/60">Designed by</span>
            <AssetImage src={calrixLogo.url} alt="Calrix Softworks" className="h-7 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
              <span className="text-[var(--gold)] font-display font-semibold tracking-[0.2em] text-[11px]">CALRIX SOFTWORKS</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a href="https://wa.me/255658290080" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)] hover:scale-110 transition-transform">
        <Icon name="whatsapp" className="h-7 w-7" />
      </a>
    </div>
  );
}


