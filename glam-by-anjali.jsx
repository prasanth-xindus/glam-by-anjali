import { useState, useEffect, useRef } from "react";

// ── Palette & typography ──────────────────────────────────────────────
const GOOGLE_FONTS =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap";

// ── Default site content (fully editable via admin) ───────────────────
const DEFAULT_CONTENT = {
  brand: {
    name: "Glam By Anjali Gokul",
    tagline: "Bridal Beauty Artistry",
    artistName: "Anjali Gokul",
    bio: "With over 8 years of experience transforming brides across South India and beyond, I believe every bride deserves to feel like the most radiant version of herself. My work blends timeless elegance with modern artistry — whether you dream of a dewy, luminous look or a rich, regal bridal glow.",
    location: "Chennai, Tamil Nadu",
    phone: "+91 98765 43210",
    email: "hello@glambyanjali.com",
    instagram: "@glambyanjali",
    accentColor: "#c9a96e",
    bgColor: "#0d0b09",
    heroImage: "",
  },
  hero: {
    headline: "Your Most Radiant Day",
    subheadline: "Starts Here",
    cta: "Book a Consultation",
    ctaLink: "#contact",
  },
  services: [
    {
      id: 1,
      title: "Bridal Makeup",
      price: "₹25,000",
      description:
        "Full bridal glam for your D-day. Includes skin prep, HD / airbrush makeup, contouring, and setting for all-day wear.",
      icon: "💍",
    },
    {
      id: 2,
      title: "Pre-Bridal Package",
      price: "₹18,000",
      description:
        "Mehendi, sangeet, and reception looks bundled for the celebration weekend.",
      icon: "✨",
    },
    {
      id: 3,
      title: "Airbrush Makeup",
      price: "₹12,000",
      description:
        "Flawless, camera-ready finish using professional airbrush technique for a skin-like, transfer-proof look.",
      icon: "🌸",
    },
    {
      id: 4,
      title: "Hair Styling",
      price: "₹8,000",
      description:
        "Braid, updo, blowout, or modern half-up styles crafted to complement your bridal look and jewellery.",
      icon: "🪷",
    },
    {
      id: 5,
      title: "Party / Event Makeup",
      price: "₹5,000",
      description:
        "Glam looks for cocktail evenings, corporate events, photoshoots, and family celebrations.",
      icon: "🥂",
    },
    {
      id: 6,
      title: "Bridal Trial",
      price: "₹6,000",
      description:
        "A full rehearsal of your wedding-day look, so you can walk down the aisle with total confidence.",
      icon: "🪞",
    },
  ],
  gallery: [
    {
      id: 1,
      title: "South Indian Bridal",
      tag: "Bridal",
      placeholder: "bg1",
    },
    { id: 2, title: "Reception Glam", tag: "Reception", placeholder: "bg2" },
    { id: 3, title: "Mehendi Dewy", tag: "Mehendi", placeholder: "bg3" },
    { id: 4, title: "Airbrush Finish", tag: "Airbrush", placeholder: "bg4" },
    {
      id: 5,
      title: "North Indian Bridal",
      tag: "Bridal",
      placeholder: "bg5",
    },
    {
      id: 6,
      title: "Classic Updo",
      tag: "Hair",
      placeholder: "bg6",
    },
  ],
  testimonials: [
    {
      id: 1,
      name: "Priya Rajan",
      event: "Bride — December 2024",
      text: "Anjali is an absolute artist. She listened to every detail I wanted and delivered something even better than I imagined. I felt like a queen on my wedding day.",
      rating: 5,
    },
    {
      id: 2,
      name: "Kavitha Suresh",
      event: "Bride — March 2024",
      text: "From the trial to the wedding morning, Anjali was calm, professional, and incredibly talented. My makeup lasted through tears, hugs, and hours of dancing!",
      rating: 5,
    },
    {
      id: 3,
      name: "Deepa Menon",
      event: "Bride — October 2023",
      text: "The airbrush technique she uses is unreal — photos looked stunning and skin felt weightless. I still get compliments on my wedding pictures.",
      rating: 5,
    },
  ],
  faq: [
    {
      id: 1,
      q: "How far in advance should I book?",
      a: "Bridal slots fill up fast — I recommend booking at least 6–8 months ahead, especially for peak wedding season (Oct–Feb).",
    },
    {
      id: 2,
      q: "Do you travel for destination weddings?",
      a: "Absolutely! I travel across India and internationally. Travel + accommodation charges apply — reach out for a custom quote.",
    },
    {
      id: 3,
      q: "What products do you use?",
      a: "I work exclusively with professional, skin-safe products from MAC, NARS, Charlotte Tilbury, and luxury airbrush brands.",
    },
    {
      id: 4,
      q: "Is a trial session mandatory?",
      a: "It's not mandatory, but highly recommended. The trial helps us nail your exact look and gives you peace of mind before the big day.",
    },
  ],
  nav: [
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  sectionVisibility: {
    hero: true,
    services: true,
    gallery: true,
    about: true,
    testimonials: true,
    faq: true,
    contact: true,
  },
  sectionOrder: [
    "hero",
    "services",
    "gallery",
    "about",
    "testimonials",
    "faq",
    "contact",
  ],
};

// ── Utility ────────────────────────────────────────────────────────────
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// placeholder gradient swatches for gallery cards (no real images needed)
const GALLERY_GRADIENTS = [
  "linear-gradient(135deg,#4a2c2a,#c9a96e)",
  "linear-gradient(135deg,#1a1a2e,#c9a96e)",
  "linear-gradient(135deg,#2d1b3d,#e8b4cb)",
  "linear-gradient(135deg,#0d2137,#c9a96e)",
  "linear-gradient(135deg,#2a1a0e,#e8c090)",
  "linear-gradient(135deg,#1a2a1a,#a8c090)",
  "linear-gradient(135deg,#2d2d1a,#d4c070)",
  "linear-gradient(135deg,#1a0d2e,#c090e8)",
];

// ══════════════════════════════════════════════════════════════════════
//  MAIN APP
// ══════════════════════════════════════════════════════════════════════
export default function App() {
  const [content, setContent] = useState(() => {
    try {
      const saved = localStorage.getItem("glamAnjaliContent");
      return saved ? { ...DEFAULT_CONTENT, ...JSON.parse(saved) } : DEFAULT_CONTENT;
    } catch {
      return DEFAULT_CONTENT;
    }
  });
  const [adminOpen, setAdminOpen] = useState(false);

  const save = (updater) => {
    setContent((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      try { localStorage.setItem("glamAnjaliContent", JSON.stringify(next)); } catch {}
      return next;
    });
  };

  return (
    <>
      <style>{`
        @import url('${GOOGLE_FONTS}');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --gold: ${content.brand.accentColor};
          --bg: ${content.brand.bgColor};
          --bg2: #16120e;
          --text: #f5ede0;
          --muted: #a08060;
          --card: #1e1812;
          --border: rgba(201,169,110,.18);
        }
        html { scroll-behavior: smooth; }
        body { background: var(--bg); color: var(--text); font-family: 'Jost', sans-serif; }
        ::selection { background: var(--gold); color: var(--bg); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 3px; }

        /* nav */
        .site-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 900; padding: 0 5vw;
          display: flex; align-items: center; justify-content: space-between; height: 68px;
          background: linear-gradient(to bottom, rgba(13,11,9,.96) 0%, rgba(13,11,9,0) 100%);
          backdrop-filter: blur(8px); border-bottom: 1px solid var(--border); }
        .site-nav .logo { font-family: 'Playfair Display', serif; font-size: 1.1rem; letter-spacing: .08em; color: var(--gold); text-decoration: none; }
        .site-nav ul { list-style: none; display: flex; gap: 2rem; }
        .site-nav ul a { color: var(--muted); text-decoration: none; font-size: .8rem; letter-spacing: .12em; text-transform: uppercase;
          transition: color .2s; }
        .site-nav ul a:hover { color: var(--gold); }
        .nav-admin-btn { background: transparent; border: 1px solid var(--gold); color: var(--gold);
          padding: .35rem .9rem; font-size: .75rem; letter-spacing: .1em; text-transform: uppercase;
          cursor: pointer; transition: all .2s; border-radius: 2px; }
        .nav-admin-btn:hover { background: var(--gold); color: var(--bg); }

        /* hero */
        .hero { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center;
          text-align: center; position: relative; overflow: hidden; padding: 120px 5vw 80px; }
        .hero-bg { position: absolute; inset: 0; background: radial-gradient(ellipse 80% 60% at 50% 40%, rgba(201,169,110,.08) 0%, transparent 70%); pointer-events: none; }
        .hero-ornament { font-size: 5rem; opacity: .12; position: absolute; }
        .hero h1 { font-family: 'Playfair Display', serif; font-size: clamp(3rem, 8vw, 7rem); font-weight: 400; line-height: 1;
          color: var(--text); letter-spacing: -.01em; }
        .hero h1 em { font-style: italic; color: var(--gold); }
        .hero p { font-family: 'Cormorant Garamond', serif; font-size: clamp(1.1rem, 2vw, 1.5rem); color: var(--muted);
          margin: 1.5rem 0 2.5rem; letter-spacing: .04em; font-style: italic; }
        .hero-cta { display: inline-block; border: 1px solid var(--gold); color: var(--gold); padding: .9rem 2.5rem;
          text-decoration: none; letter-spacing: .15em; font-size: .8rem; text-transform: uppercase;
          transition: all .3s; }
        .hero-cta:hover { background: var(--gold); color: var(--bg); }
        .hero-scroll-hint { position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%);
          display: flex; flex-direction: column; align-items: center; gap: .5rem; opacity: .4; font-size: .7rem; letter-spacing: .15em; text-transform: uppercase; }
        .hero-scroll-hint span { width: 1px; height: 40px; background: var(--gold); animation: scrollLine 2s ease-in-out infinite; }
        @keyframes scrollLine { 0%,100%{opacity:.2;transform:scaleY(.5)} 50%{opacity:1;transform:scaleY(1)} }

        /* sections */
        section { padding: 100px 5vw; }
        .section-label { font-size: .7rem; letter-spacing: .25em; text-transform: uppercase; color: var(--gold); margin-bottom: .75rem; }
        .section-title { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4vw, 3.5rem); font-weight: 400; line-height: 1.1; }
        .section-title em { font-style: italic; color: var(--gold); }
        .section-divider { width: 60px; height: 1px; background: var(--gold); margin: 1.5rem 0 3rem; }

        /* services */
        .services-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5px; background: var(--border); border: 1px solid var(--border); }
        .service-card { background: var(--card); padding: 2.5rem; display: flex; flex-direction: column; gap: 1rem;
          transition: background .25s; }
        .service-card:hover { background: #241e16; }
        .service-icon { font-size: 2rem; }
        .service-title { font-family: 'Playfair Display', serif; font-size: 1.25rem; }
        .service-price { font-size: .85rem; color: var(--gold); letter-spacing: .06em; font-weight: 500; }
        .service-desc { font-size: .88rem; color: var(--muted); line-height: 1.7; }

        /* gallery */
        .gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 4px; }
        .gallery-item { aspect-ratio: 3/4; position: relative; overflow: hidden; cursor: pointer; }
        .gallery-item:nth-child(3n+2) { aspect-ratio: 3/5; }
        .gallery-img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s; }
        .gallery-item:hover .gallery-img { transform: scale(1.06); }
        .gallery-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(13,11,9,.85) 0%, transparent 60%);
          opacity: 0; transition: opacity .3s; display: flex; flex-direction: column; justify-content: flex-end; padding: 1.5rem; }
        .gallery-item:hover .gallery-overlay { opacity: 1; }
        .gallery-tag { font-size: .7rem; letter-spacing: .2em; text-transform: uppercase; color: var(--gold); margin-bottom: .3rem; }
        .gallery-title-text { font-family: 'Playfair Display', serif; font-size: 1rem; }

        /* about */
        .about-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
        .about-img-wrap { aspect-ratio: 3/4; background: var(--card); border: 1px solid var(--border); position: relative; overflow: hidden; }
        .about-img-placeholder { width: 100%; height: 100%; background: linear-gradient(135deg,#2a1a0e,var(--gold));
          display: flex; align-items: center; justify-content: center; font-size: 5rem; opacity: .3; }
        .about-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 3rem; }
        .stat { border-left: 2px solid var(--gold); padding-left: 1rem; }
        .stat-num { font-family: 'Playfair Display', serif; font-size: 2.5rem; color: var(--gold); }
        .stat-label { font-size: .78rem; color: var(--muted); letter-spacing: .1em; text-transform: uppercase; }

        /* testimonials */
        .testi-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; }
        .testi-card { background: var(--card); border: 1px solid var(--border); padding: 2.5rem; display: flex; flex-direction: column; gap: 1.25rem; }
        .testi-stars { color: var(--gold); letter-spacing: .1em; }
        .testi-text { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; font-style: italic; line-height: 1.7; color: var(--text); }
        .testi-name { font-size: .8rem; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
        .testi-event { font-size: .75rem; color: var(--gold); }

        /* faq */
        .faq-list { max-width: 760px; display: flex; flex-direction: column; }
        .faq-item { border-bottom: 1px solid var(--border); }
        .faq-q { width: 100%; background: none; border: none; color: var(--text); text-align: left; padding: 1.5rem 0;
          font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; cursor: pointer; display: flex; justify-content: space-between;
          align-items: center; gap: 1rem; }
        .faq-q span { color: var(--gold); font-size: 1.2rem; flex-shrink: 0; }
        .faq-a { font-size: .9rem; color: var(--muted); line-height: 1.8; padding-bottom: 1.5rem; max-height: 0; overflow: hidden; transition: max-height .3s ease; }
        .faq-a.open { max-height: 200px; }

        /* contact */
        .contact-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; }
        .contact-info { display: flex; flex-direction: column; gap: 1.5rem; }
        .contact-item { display: flex; align-items: flex-start; gap: 1rem; }
        .contact-icon { font-size: 1.2rem; flex-shrink: 0; }
        .contact-label { font-size: .7rem; letter-spacing: .15em; text-transform: uppercase; color: var(--gold); margin-bottom: .2rem; }
        .contact-val { font-size: .95rem; color: var(--text); }
        .contact-form { display: flex; flex-direction: column; gap: 1rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .form-field { display: flex; flex-direction: column; gap: .4rem; }
        .form-field label { font-size: .7rem; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
        .form-field input, .form-field select, .form-field textarea {
          background: var(--card); border: 1px solid var(--border); color: var(--text);
          padding: .75rem 1rem; font-family: 'Jost', sans-serif; font-size: .9rem; outline: none;
          transition: border-color .2s; resize: none; }
        .form-field input:focus, .form-field select:focus, .form-field textarea:focus { border-color: var(--gold); }
        .form-field select option { background: var(--card); }
        .submit-btn { background: var(--gold); color: var(--bg); border: none; padding: 1rem 2.5rem;
          font-family: 'Jost', sans-serif; letter-spacing: .15em; font-size: .8rem; text-transform: uppercase;
          cursor: pointer; transition: opacity .2s; align-self: flex-start; }
        .submit-btn:hover { opacity: .85; }

        /* footer */
        footer { border-top: 1px solid var(--border); padding: 3rem 5vw; display: flex; align-items: center;
          justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
        footer .logo { font-family: 'Playfair Display', serif; font-size: 1rem; color: var(--gold); }
        footer .copy { font-size: .75rem; color: var(--muted); }

        /* ── ADMIN PANEL ───────────────────────────────────── */
        .admin-overlay { position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,.7); backdrop-filter: blur(4px); display: flex; }
        .admin-panel { width: min(900px, 96vw); margin: auto; background: #111009; border: 1px solid var(--border);
          display: flex; flex-direction: column; max-height: 92vh; overflow: hidden; }
        .admin-header { padding: 1.25rem 1.75rem; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
        .admin-header h2 { font-family: 'Playfair Display', serif; font-size: 1.25rem; color: var(--gold); }
        .admin-close { background: none; border: none; color: var(--muted); font-size: 1.5rem; cursor: pointer; line-height: 1; }
        .admin-body { display: flex; flex: 1; overflow: hidden; }
        .admin-sidebar { width: 180px; flex-shrink: 0; border-right: 1px solid var(--border); padding: 1rem 0; overflow-y: auto; }
        .admin-tab { width: 100%; background: none; border: none; color: var(--muted); text-align: left; padding: .7rem 1.5rem;
          font-size: .8rem; letter-spacing: .1em; text-transform: uppercase; cursor: pointer; transition: all .15s; }
        .admin-tab.active, .admin-tab:hover { color: var(--gold); background: rgba(201,169,110,.06); }
        .admin-content { flex: 1; overflow-y: auto; padding: 1.75rem; display: flex; flex-direction: column; gap: 1.5rem; }

        /* admin form bits */
        .af-group { display: flex; flex-direction: column; gap: .4rem; }
        .af-label { font-size: .7rem; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
        .af-input, .af-textarea, .af-select {
          background: var(--card); border: 1px solid var(--border); color: var(--text);
          padding: .6rem .9rem; font-family: 'Jost',sans-serif; font-size: .88rem; outline: none; transition: border-color .2s; width: 100%; }
        .af-input:focus, .af-textarea:focus, .af-select:focus { border-color: var(--gold); }
        .af-textarea { resize: vertical; min-height: 80px; }
        .af-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .af-card { background: var(--card); border: 1px solid var(--border); padding: 1.25rem; display: flex; flex-direction: column; gap: .75rem; }
        .af-card-header { display: flex; align-items: center; justify-content: space-between; }
        .af-card-title { font-family: 'Cormorant Garamond', serif; font-size: 1rem; }
        .af-del-btn { background: none; border: none; color: #a04040; cursor: pointer; font-size: .9rem; }
        .af-add-btn { background: none; border: 1px dashed var(--border); color: var(--gold); padding: .7rem; width: 100%;
          cursor: pointer; font-size: .8rem; letter-spacing: .1em; text-transform: uppercase; transition: all .2s; }
        .af-add-btn:hover { border-color: var(--gold); background: rgba(201,169,110,.05); }
        .af-save-bar { margin-top: auto; padding-top: 1.5rem; border-top: 1px solid var(--border); display: flex; gap: 1rem; align-items: center; }
        .af-save-btn { background: var(--gold); color: var(--bg); border: none; padding: .7rem 2rem;
          font-family: 'Jost',sans-serif; letter-spacing: .12em; font-size: .8rem; text-transform: uppercase; cursor: pointer; }
        .af-reset-btn { background: none; border: 1px solid #a04040; color: #a04040; padding: .7rem 1.5rem;
          font-size: .8rem; letter-spacing: .1em; text-transform: uppercase; cursor: pointer; }
        .af-toggle { display: flex; align-items: center; gap: .75rem; }
        .af-toggle input[type=checkbox] { width: 18px; height: 18px; accent-color: var(--gold); cursor: pointer; }
        .drag-handle { cursor: grab; color: var(--muted); margin-right: .5rem; }

        /* color swatch */
        .color-row { display: flex; align-items: center; gap: .75rem; }
        .color-preview { width: 32px; height: 32px; border-radius: 50%; border: 2px solid var(--border); }

        /* responsive */
        @media(max-width:768px){
          .about-inner, .contact-inner { grid-template-columns: 1fr; gap: 40px; }
          .form-row { grid-template-columns: 1fr; }
          .site-nav ul { display: none; }
          .admin-body { flex-direction: column; }
          .admin-sidebar { width: 100%; max-height: 120px; overflow-x: auto; overflow-y: hidden; display: flex; border-right: none; border-bottom: 1px solid var(--border); }
          .admin-tab { white-space: nowrap; }
          .af-row { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* Public site */}
      <SiteNav content={content} onAdmin={() => setAdminOpen(true)} />
      <PublicSite content={content} />

      {/* Admin panel */}
      {adminOpen && (
        <AdminPanel
          content={content}
          onSave={save}
          onClose={() => setAdminOpen(false)}
        />
      )}
    </>
  );
}

// ══════════════════════════════════════════════════════════════════════
//  NAV
// ══════════════════════════════════════════════════════════════════════
function SiteNav({ content, onAdmin }) {
  return (
    <nav className="site-nav">
      <a href="#" className="logo">{content.brand.name}</a>
      <ul>
        {content.nav.map((n) => (
          <li key={n.label}><a href={n.href}>{n.label}</a></li>
        ))}
      </ul>
      <button className="nav-admin-btn" onClick={onAdmin}>✦ Admin</button>
    </nav>
  );
}

// ══════════════════════════════════════════════════════════════════════
//  PUBLIC SITE
// ══════════════════════════════════════════════════════════════════════
function PublicSite({ content }) {
  const order = content.sectionOrder || DEFAULT_CONTENT.sectionOrder;
  const vis = content.sectionVisibility || DEFAULT_CONTENT.sectionVisibility;

  const sectionMap = {
    hero: <HeroSection key="hero" content={content} />,
    services: <ServicesSection key="services" content={content} />,
    gallery: <GallerySection key="gallery" content={content} />,
    about: <AboutSection key="about" content={content} />,
    testimonials: <TestimonialsSection key="testimonials" content={content} />,
    faq: <FAQSection key="faq" content={content} />,
    contact: <ContactSection key="contact" content={content} />,
  };

  return (
    <main>
      {order.filter((s) => vis[s] !== false).map((s) => sectionMap[s])}
      <footer>
        <span className="logo">{content.brand.name}</span>
        <span className="copy">© {new Date().getFullYear()} {content.brand.name}. Crafted with love.</span>
      </footer>
    </main>
  );
}

function HeroSection({ content }) {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg" />
      <p className="section-label">{content.brand.tagline}</p>
      <h1>
        {content.hero.headline} <em>{content.hero.subheadline}</em>
      </h1>
      <p>{content.brand.location}</p>
      <a href={content.hero.ctaLink} className="hero-cta">{content.hero.cta}</a>
      <div className="hero-scroll-hint">
        <span />
        scroll
      </div>
    </section>
  );
}

function ServicesSection({ content }) {
  return (
    <section id="services">
      <p className="section-label">What I Offer</p>
      <h2 className="section-title">Services & <em>Packages</em></h2>
      <div className="section-divider" />
      <div className="services-grid">
        {content.services.map((s) => (
          <div key={s.id} className="service-card">
            <div className="service-icon">{s.icon}</div>
            <div>
              <div className="service-title">{s.title}</div>
              <div className="service-price">{s.price}</div>
            </div>
            <p className="service-desc">{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function GallerySection({ content }) {
  return (
    <section id="gallery" style={{ background: "var(--bg2)" }}>
      <p className="section-label">Portfolio</p>
      <h2 className="section-title">The <em>Gallery</em></h2>
      <div className="section-divider" />
      <div className="gallery-grid">
        {content.gallery.map((item, i) => (
          <div key={item.id} className="gallery-item">
            <div
              className="gallery-img"
              style={{ background: GALLERY_GRADIENTS[i % GALLERY_GRADIENTS.length] }}
            />
            <div className="gallery-overlay">
              <div className="gallery-tag">{item.tag}</div>
              <div className="gallery-title-text">{item.title}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AboutSection({ content }) {
  return (
    <section id="about">
      <div className="about-inner">
        <div className="about-img-wrap">
          <div className="about-img-placeholder">🌸</div>
        </div>
        <div>
          <p className="section-label">The Artist</p>
          <h2 className="section-title">Meet <em>{content.brand.artistName}</em></h2>
          <div className="section-divider" />
          <p style={{ color: "var(--muted)", lineHeight: 1.85, fontSize: ".95rem" }}>
            {content.brand.bio}
          </p>
          <div className="about-stats">
            <div className="stat">
              <div className="stat-num">8+</div>
              <div className="stat-label">Years of Experience</div>
            </div>
            <div className="stat">
              <div className="stat-num">500+</div>
              <div className="stat-label">Brides Transformed</div>
            </div>
            <div className="stat">
              <div className="stat-num">20+</div>
              <div className="stat-label">Cities Covered</div>
            </div>
            <div className="stat">
              <div className="stat-num">100%</div>
              <div className="stat-label">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection({ content }) {
  return (
    <section id="testimonials" style={{ background: "var(--bg2)" }}>
      <p className="section-label">Client Stories</p>
      <h2 className="section-title">Words of <em>Love</em></h2>
      <div className="section-divider" />
      <div className="testi-grid">
        {content.testimonials.map((t) => (
          <div key={t.id} className="testi-card">
            <div className="testi-stars">{"★".repeat(t.rating)}</div>
            <p className="testi-text">"{t.text}"</p>
            <div>
              <div className="testi-name">{t.name}</div>
              <div className="testi-event">{t.event}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FAQSection({ content }) {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq">
      <p className="section-label">FAQs</p>
      <h2 className="section-title">Frequently Asked <em>Questions</em></h2>
      <div className="section-divider" />
      <div className="faq-list">
        {content.faq.map((f) => (
          <div key={f.id} className="faq-item">
            <button className="faq-q" onClick={() => setOpen(open === f.id ? null : f.id)}>
              {f.q}
              <span>{open === f.id ? "−" : "+"}</span>
            </button>
            <div className={`faq-a${open === f.id ? " open" : ""}`}>{f.a}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ContactSection({ content }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", date: "", message: "" });
  const [sent, setSent] = useState(false);
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <section id="contact" style={{ background: "var(--bg2)" }}>
      <p className="section-label">Get in Touch</p>
      <h2 className="section-title">Book a <em>Consultation</em></h2>
      <div className="section-divider" />
      <div className="contact-inner">
        <div className="contact-info">
          {[
            { icon: "📍", label: "Location", val: content.brand.location },
            { icon: "📞", label: "Phone", val: content.brand.phone },
            { icon: "✉️", label: "Email", val: content.brand.email },
            { icon: "📸", label: "Instagram", val: content.brand.instagram },
          ].map((c) => (
            <div key={c.label} className="contact-item">
              <span className="contact-icon">{c.icon}</span>
              <div>
                <div className="contact-label">{c.label}</div>
                <div className="contact-val">{c.val}</div>
              </div>
            </div>
          ))}
        </div>
        {sent ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "var(--card)", border: "1px solid var(--border)", padding: "3rem", textAlign: "center" }}>
            <div>
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>✨</div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.5rem", marginBottom: ".75rem" }}>Thank You!</div>
              <p style={{ color: "var(--muted)", fontSize: ".9rem" }}>I'll be in touch within 24 hours.</p>
            </div>
          </div>
        ) : (
          <form className="contact-form" onSubmit={submit}>
            <div className="form-row">
              <div className="form-field">
                <label>Full Name</label>
                <input name="name" value={form.name} onChange={handle} required />
              </div>
              <div className="form-field">
                <label>Email</label>
                <input name="email" type="email" value={form.email} onChange={handle} required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>Phone</label>
                <input name="phone" value={form.phone} onChange={handle} />
              </div>
              <div className="form-field">
                <label>Service</label>
                <select name="service" value={form.service} onChange={handle}>
                  <option value="">Select a service</option>
                  {content.services.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-field">
              <label>Wedding / Event Date</label>
              <input name="date" type="date" value={form.date} onChange={handle} />
            </div>
            <div className="form-field">
              <label>Message</label>
              <textarea name="message" rows={4} value={form.message} onChange={handle} />
            </div>
            <button type="submit" className="submit-btn">Send Enquiry</button>
          </form>
        )}
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════════
//  ADMIN PANEL
// ══════════════════════════════════════════════════════════════════════
const TABS = [
  "Brand",
  "Hero",
  "Services",
  "Gallery",
  "Testimonials",
  "FAQ",
  "Navigation",
  "Layout",
];

function AdminPanel({ content, onSave, onClose }) {
  const [local, setLocal] = useState(JSON.parse(JSON.stringify(content)));
  const [tab, setTab] = useState("Brand");
  const [saved, setSaved] = useState(false);

  const update = (path, val) => {
    setLocal((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const parts = path.split(".");
      let obj = next;
      for (let i = 0; i < parts.length - 1; i++) obj = obj[parts[i]];
      obj[parts[parts.length - 1]] = val;
      return next;
    });
  };

  const handleSave = () => {
    onSave(local);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    if (confirm("Reset all content to defaults?")) {
      setLocal(JSON.parse(JSON.stringify(DEFAULT_CONTENT)));
    }
  };

  return (
    <div className="admin-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="admin-panel">
        <div className="admin-header">
          <h2>✦ Admin Panel — Glam By Anjali</h2>
          <button className="admin-close" onClick={onClose}>×</button>
        </div>
        <div className="admin-body">
          <div className="admin-sidebar">
            {TABS.map((t) => (
              <button key={t} className={`admin-tab${tab === t ? " active" : ""}`} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>
          <div className="admin-content">
            {tab === "Brand" && <BrandTab local={local} update={update} />}
            {tab === "Hero" && <HeroTab local={local} update={update} />}
            {tab === "Services" && <ServicesTab local={local} setLocal={setLocal} />}
            {tab === "Gallery" && <GalleryTab local={local} setLocal={setLocal} />}
            {tab === "Testimonials" && <TestimonialsTab local={local} setLocal={setLocal} />}
            {tab === "FAQ" && <FAQTab local={local} setLocal={setLocal} />}
            {tab === "Navigation" && <NavTab local={local} setLocal={setLocal} />}
            {tab === "Layout" && <LayoutTab local={local} setLocal={setLocal} />}

            <div className="af-save-bar">
              <button className="af-save-btn" onClick={handleSave}>
                {saved ? "✓ Saved!" : "Save Changes"}
              </button>
              <button className="af-reset-btn" onClick={handleReset}>Reset Defaults</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Admin Tabs ─────────────────────────────────────────────────────────

function BrandTab({ local, update }) {
  return (
    <>
      <p className="section-label" style={{marginBottom:0}}>Brand Identity</p>
      <div className="af-row">
        <Field label="Brand Name" value={local.brand.name} onChange={(v) => update("brand.name", v)} />
        <Field label="Artist Name" value={local.brand.artistName} onChange={(v) => update("brand.artistName", v)} />
      </div>
      <Field label="Tagline" value={local.brand.tagline} onChange={(v) => update("brand.tagline", v)} />
      <FieldArea label="Bio / About Text" value={local.brand.bio} onChange={(v) => update("brand.bio", v)} />
      <div className="af-row">
        <Field label="Location" value={local.brand.location} onChange={(v) => update("brand.location", v)} />
        <Field label="Phone" value={local.brand.phone} onChange={(v) => update("brand.phone", v)} />
      </div>
      <div className="af-row">
        <Field label="Email" value={local.brand.email} onChange={(v) => update("brand.email", v)} />
        <Field label="Instagram Handle" value={local.brand.instagram} onChange={(v) => update("brand.instagram", v)} />
      </div>
      <div className="af-group">
        <label className="af-label">Accent / Gold Color</label>
        <div className="color-row">
          <div className="color-preview" style={{ background: local.brand.accentColor }} />
          <input className="af-input" style={{width:"140px"}} type="text" value={local.brand.accentColor}
            onChange={(e) => update("brand.accentColor", e.target.value)} />
          <input type="color" value={local.brand.accentColor} style={{height:"36px",cursor:"pointer"}}
            onChange={(e) => update("brand.accentColor", e.target.value)} />
        </div>
      </div>
      <div className="af-group">
        <label className="af-label">Background Color</label>
        <div className="color-row">
          <div className="color-preview" style={{ background: local.brand.bgColor }} />
          <input className="af-input" style={{width:"140px"}} type="text" value={local.brand.bgColor}
            onChange={(e) => update("brand.bgColor", e.target.value)} />
          <input type="color" value={local.brand.bgColor} style={{height:"36px",cursor:"pointer"}}
            onChange={(e) => update("brand.bgColor", e.target.value)} />
        </div>
      </div>
    </>
  );
}

function HeroTab({ local, update }) {
  return (
    <>
      <p className="section-label" style={{marginBottom:0}}>Hero Section</p>
      <Field label="Main Headline" value={local.hero.headline} onChange={(v) => update("hero.headline", v)} />
      <Field label="Sub-headline (italic gold)" value={local.hero.subheadline} onChange={(v) => update("hero.subheadline", v)} />
      <div className="af-row">
        <Field label="CTA Button Text" value={local.hero.cta} onChange={(v) => update("hero.cta", v)} />
        <Field label="CTA Link" value={local.hero.ctaLink} onChange={(v) => update("hero.ctaLink", v)} />
      </div>
    </>
  );
}

function ServicesTab({ local, setLocal }) {
  const addService = () => setLocal((p) => ({
    ...p,
    services: [...p.services, { id: Date.now(), title: "New Service", price: "₹0", description: "", icon: "✨" }],
  }));
  const del = (id) => setLocal((p) => ({ ...p, services: p.services.filter((s) => s.id !== id) }));
  const upd = (id, key, val) => setLocal((p) => ({
    ...p, services: p.services.map((s) => s.id === id ? { ...s, [key]: val } : s),
  }));

  return (
    <>
      <p className="section-label" style={{marginBottom:0}}>Services</p>
      {local.services.map((s) => (
        <div key={s.id} className="af-card">
          <div className="af-card-header">
            <span className="af-card-title">{s.title || "Untitled"}</span>
            <button className="af-del-btn" onClick={() => del(s.id)}>🗑</button>
          </div>
          <div className="af-row">
            <Field label="Title" value={s.title} onChange={(v) => upd(s.id, "title", v)} />
            <Field label="Price" value={s.price} onChange={(v) => upd(s.id, "price", v)} />
          </div>
          <div className="af-row">
            <Field label="Icon (emoji)" value={s.icon} onChange={(v) => upd(s.id, "icon", v)} />
          </div>
          <FieldArea label="Description" value={s.description} onChange={(v) => upd(s.id, "description", v)} />
        </div>
      ))}
      <button className="af-add-btn" onClick={addService}>+ Add Service</button>
    </>
  );
}

function GalleryTab({ local, setLocal }) {
  const add = () => setLocal((p) => ({
    ...p, gallery: [...p.gallery, { id: Date.now(), title: "New Look", tag: "Bridal" }],
  }));
  const del = (id) => setLocal((p) => ({ ...p, gallery: p.gallery.filter((g) => g.id !== id) }));
  const upd = (id, key, val) => setLocal((p) => ({
    ...p, gallery: p.gallery.map((g) => g.id === id ? { ...g, [key]: val } : g),
  }));

  return (
    <>
      <p className="section-label" style={{marginBottom:0}}>Gallery Items</p>
      <p style={{fontSize:".8rem",color:"var(--muted)"}}>Each card appears as a styled gradient tile. Upload real images by providing an image URL.</p>
      {local.gallery.map((g) => (
        <div key={g.id} className="af-card">
          <div className="af-card-header">
            <span className="af-card-title">{g.title}</span>
            <button className="af-del-btn" onClick={() => del(g.id)}>🗑</button>
          </div>
          <div className="af-row">
            <Field label="Title" value={g.title} onChange={(v) => upd(g.id, "title", v)} />
            <Field label="Tag / Category" value={g.tag} onChange={(v) => upd(g.id, "tag", v)} />
          </div>
          <Field label="Image URL (optional)" value={g.imageUrl || ""} onChange={(v) => upd(g.id, "imageUrl", v)} />
        </div>
      ))}
      <button className="af-add-btn" onClick={add}>+ Add Gallery Item</button>
    </>
  );
}

function TestimonialsTab({ local, setLocal }) {
  const add = () => setLocal((p) => ({
    ...p, testimonials: [...p.testimonials, { id: Date.now(), name: "", event: "", text: "", rating: 5 }],
  }));
  const del = (id) => setLocal((p) => ({ ...p, testimonials: p.testimonials.filter((t) => t.id !== id) }));
  const upd = (id, key, val) => setLocal((p) => ({
    ...p, testimonials: p.testimonials.map((t) => t.id === id ? { ...t, [key]: val } : t),
  }));

  return (
    <>
      <p className="section-label" style={{marginBottom:0}}>Testimonials</p>
      {local.testimonials.map((t) => (
        <div key={t.id} className="af-card">
          <div className="af-card-header">
            <span className="af-card-title">{t.name || "Unnamed"}</span>
            <button className="af-del-btn" onClick={() => del(t.id)}>🗑</button>
          </div>
          <div className="af-row">
            <Field label="Client Name" value={t.name} onChange={(v) => upd(t.id, "name", v)} />
            <Field label="Event / Label" value={t.event} onChange={(v) => upd(t.id, "event", v)} />
          </div>
          <FieldArea label="Quote" value={t.text} onChange={(v) => upd(t.id, "text", v)} />
          <div className="af-group">
            <label className="af-label">Rating (1–5)</label>
            <input className="af-input" type="number" min={1} max={5} value={t.rating}
              onChange={(e) => upd(t.id, "rating", Number(e.target.value))} style={{width:"80px"}} />
          </div>
        </div>
      ))}
      <button className="af-add-btn" onClick={add}>+ Add Testimonial</button>
    </>
  );
}

function FAQTab({ local, setLocal }) {
  const add = () => setLocal((p) => ({
    ...p, faq: [...p.faq, { id: Date.now(), q: "", a: "" }],
  }));
  const del = (id) => setLocal((p) => ({ ...p, faq: p.faq.filter((f) => f.id !== id) }));
  const upd = (id, key, val) => setLocal((p) => ({
    ...p, faq: p.faq.map((f) => f.id === id ? { ...f, [key]: val } : f),
  }));

  return (
    <>
      <p className="section-label" style={{marginBottom:0}}>FAQ</p>
      {local.faq.map((f) => (
        <div key={f.id} className="af-card">
          <div className="af-card-header">
            <span className="af-card-title">{f.q.slice(0, 40) || "Untitled"}{f.q.length > 40 ? "…" : ""}</span>
            <button className="af-del-btn" onClick={() => del(f.id)}>🗑</button>
          </div>
          <Field label="Question" value={f.q} onChange={(v) => upd(f.id, "q", v)} />
          <FieldArea label="Answer" value={f.a} onChange={(v) => upd(f.id, "a", v)} />
        </div>
      ))}
      <button className="af-add-btn" onClick={add}>+ Add FAQ</button>
    </>
  );
}

function NavTab({ local, setLocal }) {
  const upd = (i, key, val) => setLocal((p) => {
    const nav = [...p.nav];
    nav[i] = { ...nav[i], [key]: val };
    return { ...p, nav };
  });
  const add = () => setLocal((p) => ({ ...p, nav: [...p.nav, { label: "New", href: "#" }] }));
  const del = (i) => setLocal((p) => ({ ...p, nav: p.nav.filter((_, idx) => idx !== i) }));

  return (
    <>
      <p className="section-label" style={{marginBottom:0}}>Navigation Links</p>
      {local.nav.map((n, i) => (
        <div key={i} className="af-card">
          <div className="af-card-header">
            <span className="af-card-title">{n.label}</span>
            <button className="af-del-btn" onClick={() => del(i)}>🗑</button>
          </div>
          <div className="af-row">
            <Field label="Label" value={n.label} onChange={(v) => upd(i, "label", v)} />
            <Field label="Link / Href" value={n.href} onChange={(v) => upd(i, "href", v)} />
          </div>
        </div>
      ))}
      <button className="af-add-btn" onClick={add}>+ Add Nav Link</button>
    </>
  );
}

function LayoutTab({ local, setLocal }) {
  const sections = local.sectionOrder || DEFAULT_CONTENT.sectionOrder;
  const vis = local.sectionVisibility || DEFAULT_CONTENT.sectionVisibility;

  const toggleVis = (s) => setLocal((p) => ({
    ...p,
    sectionVisibility: { ...p.sectionVisibility, [s]: !p.sectionVisibility[s] },
  }));

  const move = (i, dir) => {
    const arr = [...sections];
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    setLocal((p) => ({ ...p, sectionOrder: arr }));
  };

  const LABELS = { hero:"Hero", services:"Services", gallery:"Gallery", about:"About", testimonials:"Testimonials", faq:"FAQ", contact:"Contact" };

  return (
    <>
      <p className="section-label" style={{marginBottom:0}}>Section Layout & Visibility</p>
      <p style={{fontSize:".8rem",color:"var(--muted)"}}>Toggle sections on/off and reorder them using the arrow buttons.</p>
      {sections.map((s, i) => (
        <div key={s} className="af-card" style={{flexDirection:"row",alignItems:"center",gap:"1rem"}}>
          <div style={{display:"flex",flexDirection:"column",gap:".2rem"}}>
            <button onClick={() => move(i, -1)} style={{background:"none",border:"1px solid var(--border)",color:"var(--muted)",cursor:"pointer",padding:"2px 6px",fontSize:".8rem"}}>▲</button>
            <button onClick={() => move(i, 1)} style={{background:"none",border:"1px solid var(--border)",color:"var(--muted)",cursor:"pointer",padding:"2px 6px",fontSize:".8rem"}}>▼</button>
          </div>
          <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1rem",flex:1}}>{LABELS[s] || s}</span>
          <label className="af-toggle">
            <input type="checkbox" checked={vis[s] !== false} onChange={() => toggleVis(s)} />
            <span style={{fontSize:".75rem",color:vis[s] !== false ? "var(--gold)" : "var(--muted)"}}>
              {vis[s] !== false ? "Visible" : "Hidden"}
            </span>
          </label>
        </div>
      ))}
    </>
  );
}

// ── Reusable field components ──────────────────────────────────────────
function Field({ label, value, onChange, type = "text" }) {
  return (
    <div className="af-group">
      <label className="af-label">{label}</label>
      <input className="af-input" type={type} value={value || ""} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
function FieldArea({ label, value, onChange }) {
  return (
    <div className="af-group">
      <label className="af-label">{label}</label>
      <textarea className="af-textarea" value={value || ""} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
