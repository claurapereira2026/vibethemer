"use client";

import { useState, useRef, useEffect } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Preset {
  name: string;
  bg: string; text: string; accent: string;
  heading: string; headingWeight: number; headingLineHeight: number; headingLetterSpacing: number;
  body: string; bodyWeight: number; bodyLineHeight: number; bodyLetterSpacing: number;
}

// ─── Font Data ────────────────────────────────────────────────────────────────

const ALL_FONTS = [
  "Albert Sans", "Anton", "Arvo", "Asap", "Barlow", "Barlow Condensed",
  "Barlow Semi Condensed", "Be Vietnam Pro", "Bebas Neue", "Big Shoulders Display",
  "Bitter", "Black Ops One", "Bodoni Moda", "Boogaloo", "Cabin",
  "Cardo", "Caveat", "Chakra Petch", "Cinzel", "Cormorant Garamond",
  "Courier Prime", "Crimson Pro", "DM Sans", "DM Serif Display", "Dancing Script",
  "Domine", "EB Garamond", "Epilogue", "Exo 2", "Figtree",
  "Fira Code", "Fira Sans", "Fraunces", "Fredoka", "Gilda Display",
  "Graduate", "Great Vibes", "Hind", "IBM Plex Mono", "IBM Plex Sans",
  "Inconsolata", "Indie Flower", "Instrument Sans", "Inter", "JetBrains Mono",
  "Josefin Sans", "Josefin Slab", "Jost", "Kalam", "Karla",
  "Lato", "Lexend", "Libre Baskerville", "Libre Caslon Text", "Lilita One",
  "Lobster", "Lora", "Manrope", "Marcellus", "Merriweather",
  "Montserrat", "Mulish", "Noto Sans", "Nunito", "Open Sans",
  "Oswald", "Outfit", "Overpass", "Pacifico", "Patrick Hand",
  "Paytone One", "Permanent Marker", "Playfair Display", "Plus Jakarta Sans",
  "Poppins", "PT Serif", "Quicksand", "Racing Sans One", "Raleway",
  "Righteous", "Roboto", "Roboto Mono", "Rubik", "Russo One",
  "Sacramento", "Saira Condensed", "Satisfy", "Source Code Pro", "Source Sans 3",
  "Source Serif 4", "Space Grotesk", "Space Mono", "Spectral", "Squada One",
  "Syne", "Teko", "Tenor Sans", "Titillium Web", "Unbounded",
  "Urbanist", "Vollkorn", "Work Sans", "Yellowtail", "Zilla Slab",
].sort((a, b) => a.localeCompare(b));

const FONT_WEIGHTS = [300, 400, 500, 600, 700, 800, 900];

// ─── Presets ──────────────────────────────────────────────────────────────────

const PRESETS: Preset[] = [
  {
    name: "Clean SaaS",
    bg: "#FFFFFF", text: "#1E1E2E", accent: "#6366F1",
    heading: "Plus Jakarta Sans", headingWeight: 700, headingLineHeight: 1.15, headingLetterSpacing: -0.02,
    body: "Inter", bodyWeight: 400, bodyLineHeight: 1.65, bodyLetterSpacing: 0,
  },
  {
    name: "Dark Minimal",
    bg: "#0A0A0A", text: "#F5F5F5", accent: "#3B82F6",
    heading: "Inter", headingWeight: 700, headingLineHeight: 1.1, headingLetterSpacing: -0.03,
    body: "Inter", bodyWeight: 400, bodyLineHeight: 1.65, bodyLetterSpacing: 0,
  },
  {
    name: "Warm Startup",
    bg: "#FDF6EC", text: "#2D1B0E", accent: "#F97316",
    heading: "Fraunces", headingWeight: 600, headingLineHeight: 1.2, headingLetterSpacing: -0.01,
    body: "DM Sans", bodyWeight: 400, bodyLineHeight: 1.7, bodyLetterSpacing: 0.01,
  },
  {
    name: "Retro Pop",
    bg: "#FAFB0B", text: "#111111", accent: "#E53E3E",
    heading: "Space Grotesk", headingWeight: 700, headingLineHeight: 1.0, headingLetterSpacing: -0.04,
    body: "Syne", bodyWeight: 700, bodyLineHeight: 1.5, bodyLetterSpacing: 0.04,
  },
  {
    name: "Soft Pastel",
    bg: "#F0EBFF", text: "#2D1B69", accent: "#EC4899",
    heading: "Playfair Display", headingWeight: 500, headingLineHeight: 1.25, headingLetterSpacing: 0,
    body: "Nunito", bodyWeight: 400, bodyLineHeight: 1.75, bodyLetterSpacing: 0.01,
  },
  {
    name: "Midnight Green",
    bg: "#0D1F16", text: "#E8F5E9", accent: "#22C55E",
    heading: "DM Serif Display", headingWeight: 400, headingLineHeight: 1.15, headingLetterSpacing: -0.01,
    body: "DM Sans", bodyWeight: 400, bodyLineHeight: 1.65, bodyLetterSpacing: 0,
  },
  {
    name: "Corporate Blue",
    bg: "#F8FAFC", text: "#0F172A", accent: "#2563EB",
    heading: "Manrope", headingWeight: 800, headingLineHeight: 1.1, headingLetterSpacing: -0.03,
    body: "Manrope", bodyWeight: 400, bodyLineHeight: 1.6, bodyLetterSpacing: 0,
  },
  {
    name: "Earthy Mono",
    bg: "#F5F0E8", text: "#3B2F1E", accent: "#B45309",
    heading: "Lora", headingWeight: 500, headingLineHeight: 1.3, headingLetterSpacing: 0.01,
    body: "Source Serif 4", bodyWeight: 400, bodyLineHeight: 1.75, bodyLetterSpacing: 0,
  },
];

// ─── Color Utilities ──────────────────────────────────────────────────────────

function hsvToRgb(h: number, s: number, v: number): [number, number, number] {
  const i = Math.floor(h * 6);
  const f = h * 6 - i;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);
  const cases: [number, number, number][] = [
    [v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q],
  ];
  return cases[i % 6];
}

function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
}

function hexToHsv(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return [0, 0, 1];
  const r = parseInt(clean.substring(0, 2), 16) / 255;
  const g = parseInt(clean.substring(2, 4), 16) / 255;
  const b = parseInt(clean.substring(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return [h, max === 0 ? 0 : d / max, max];
}

function isDark(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.5;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// ─── HSV Color Picker ─────────────────────────────────────────────────────────

function ColorPicker({ label, value, onChange }: {
  label: string; value: string; onChange: (v: string) => void;
}) {
  const [hexInput, setHexInput] = useState(value.toUpperCase());
  const svRef = useRef<HTMLDivElement>(null);
  const hueRef = useRef<HTMLDivElement>(null);
  const prevValueRef = useRef(value);

  // Sync hex input when value changes externally (preset applied)
  if (prevValueRef.current !== value) {
    prevValueRef.current = value;
    setHexInput(value.toUpperCase());
  }

  const [h, s, v] = hexToHsv(value);
  const hueRgb = hsvToRgb(h, 1, 1);
  const hueColor = rgbToHex(...hueRgb);

  const updateFromSV = (clientX: number, clientY: number) => {
    if (!svRef.current) return;
    const rect = svRef.current.getBoundingClientRect();
    const newS = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const newV = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height));
    const hex = rgbToHex(...hsvToRgb(h, newS, newV));
    setHexInput(hex.toUpperCase());
    onChange(hex);
  };

  const updateFromHue = (clientX: number) => {
    if (!hueRef.current) return;
    const rect = hueRef.current.getBoundingClientRect();
    const newH = Math.max(0, Math.min(0.9999, (clientX - rect.left) / rect.width));
    const hex = rgbToHex(...hsvToRgb(newH, s, v));
    setHexInput(hex.toUpperCase());
    onChange(hex);
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded border border-gray-200" style={{ backgroundColor: value }} />
          <CopyButton text={value.toUpperCase()} label={value.toUpperCase()} />
        </div>
      </div>

      {/* SV Square */}
      <div
        ref={svRef}
        className="relative w-full rounded-xl mb-2 cursor-crosshair select-none touch-none"
        style={{
          height: "160px",
          backgroundColor: hueColor,
          backgroundImage:
            "linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,1)), linear-gradient(to right, rgba(255,255,255,1), rgba(255,255,255,0))",
        }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); updateFromSV(e.clientX, e.clientY); }}
        onPointerMove={(e) => { if (e.buttons !== 1) return; updateFromSV(e.clientX, e.clientY); }}
      >
        <div
          className="absolute pointer-events-none rounded-full border-2 border-white"
          style={{
            width: 16, height: 16,
            left: `${s * 100}%`, top: `${(1 - v) * 100}%`,
            transform: "translate(-50%, -50%)",
            boxShadow: "0 0 0 1px rgba(0,0,0,0.4), 0 2px 6px rgba(0,0,0,0.4)",
          }}
        />
      </div>

      {/* Hue Slider */}
      <div
        ref={hueRef}
        className="relative w-full rounded-full mb-3 cursor-pointer select-none touch-none"
        style={{
          height: 14,
          background: "linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%)",
        }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); updateFromHue(e.clientX); }}
        onPointerMove={(e) => { if (e.buttons !== 1) return; updateFromHue(e.clientX); }}
      >
        <div
          className="absolute pointer-events-none rounded-full border-2 border-white"
          style={{
            width: 18, height: 18,
            left: `${h * 100}%`, top: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: hueColor,
            boxShadow: "0 0 0 1px rgba(0,0,0,0.3), 0 2px 6px rgba(0,0,0,0.3)",
          }}
        />
      </div>

      {/* Hex input */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg border border-gray-200 flex-shrink-0" style={{ backgroundColor: value }} />
        <input
          type="text"
          value={hexInput}
          onChange={(e) => {
            const val = e.target.value;
            setHexInput(val);
            if (/^#[0-9A-Fa-f]{6}$/.test(val)) onChange(val);
          }}
          placeholder="#000000"
          className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 font-mono focus:outline-none focus:ring-2 focus:ring-indigo-200"
        />
      </div>
    </div>
  );
}

// ─── Font Picker ──────────────────────────────────────────────────────────────

function FontPicker({ label, value, onChange }: {
  label: string; value: string; onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = ALL_FONTS.filter((f) => f.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (open && searchRef.current) searchRef.current.focus();
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</span>
        <CopyButton text={value} label={value} />
      </div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white flex items-center justify-between hover:border-gray-300 transition-colors"
        style={{ fontFamily: `'${value}', sans-serif` }}
      >
        <span className="truncate">{value}</span>
        <svg className="w-4 h-4 text-gray-400 flex-shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden">
          <div className="p-2 border-b border-gray-100">
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${ALL_FONTS.length} fonts…`}
              className="w-full text-sm px-3 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          <div ref={listRef} className="overflow-y-auto" style={{ maxHeight: 220 }}>
            {filtered.length === 0 ? (
              <p className="text-sm text-gray-400 px-3 py-4 text-center">No fonts found</p>
            ) : (
              filtered.map((f) => (
                <button
                  key={f}
                  onClick={() => { onChange(f); setOpen(false); setSearch(""); }}
                  className="w-full text-left px-3 py-2 text-sm transition-colors"
                  style={{
                    fontFamily: `'${f}', sans-serif`,
                    backgroundColor: f === value ? "#eef2ff" : undefined,
                    color: f === value ? "#4338ca" : "#374151",
                  }}
                  onMouseEnter={(e) => {
                    if (f !== value) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#f9fafb";
                  }}
                  onMouseLeave={(e) => {
                    if (f !== value) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "";
                  }}
                >
                  {f}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Copy Button ──────────────────────────────────────────────────────────────

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button
      onClick={handleCopy}
      className="text-xs px-2 py-1 rounded-md font-mono transition-colors"
      style={{ backgroundColor: copied ? "#dcfce7" : "#f3f4f6", color: copied ? "#166534" : "#6b7280" }}
    >
      {copied ? "✓" : label}
    </button>
  );
}

// ─── Slider Control ───────────────────────────────────────────────────────────

function SliderControl({ label, value, min, max, step, display, onChange }: {
  label: string; value: number; min: number; max: number; step: number;
  display: (v: number) => string; onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="text-xs text-gray-500">{label}</label>
        <span className="text-xs font-mono text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">{display(value)}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
        style={{ accentColor: "#6366f1" }}
      />
    </div>
  );
}

// ─── Mock Preview ─────────────────────────────────────────────────────────────

function MockPreview({
  headingFont, headingWeight, headingLineHeight, headingLetterSpacing,
  bodyFont, bodyWeight, bodyLineHeight, bodyLetterSpacing,
  bgColor, textColor, accentColor,
}: {
  headingFont: string; headingWeight: number; headingLineHeight: number; headingLetterSpacing: number;
  bodyFont: string; bodyWeight: number; bodyLineHeight: number; bodyLetterSpacing: number;
  bgColor: string; textColor: string; accentColor: string;
}) {
  const accentText = isDark(accentColor) ? "#ffffff" : "#000000";
  const subtle = isDark(bgColor) ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.04)";
  const border = isDark(bgColor) ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.07)";
  const muted = isDark(bgColor) ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)";

  const hStyle = {
    fontFamily: `'${headingFont}', sans-serif`,
    fontWeight: headingWeight,
    lineHeight: headingLineHeight,
    letterSpacing: `${headingLetterSpacing}em`,
    color: textColor,
  };
  const bStyle = {
    fontFamily: `'${bodyFont}', sans-serif`,
    fontWeight: bodyWeight,
    lineHeight: bodyLineHeight,
    letterSpacing: `${bodyLetterSpacing}em`,
    color: textColor,
  };

  return (
    <div className="min-h-full w-full transition-all duration-100" style={{ backgroundColor: bgColor, color: textColor }}>

      {/* Navbar */}
      <nav className="px-8 py-4 flex items-center justify-between" style={{ borderBottom: `1px solid ${border}` }}>
        <span className="text-xl" style={hStyle}>vibethemer</span>
        <div className="hidden md:flex items-center gap-7">
          {["Fonts", "Presets", "Pricing"].map((link) => (
            <span key={link} className="text-sm cursor-pointer" style={{ ...bStyle, color: muted }}>{link}</span>
          ))}
        </div>
        <button className="px-4 py-2 rounded-lg text-sm" style={{ backgroundColor: accentColor, ...bStyle, color: accentText }}>
          Try it free
        </button>
      </nav>

      {/* Hero */}
      <div className="px-8 pt-20 pb-16 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs mb-7"
          style={{ backgroundColor: hexToRgba(accentColor, 0.12), ...bStyle, color: accentColor, fontSize: "0.75rem" }}>
          ✦ 103 fonts. Infinite combinations.
        </div>
        <h1 className="text-5xl mb-5" style={hStyle}>
          Find the perfect style for your next product
        </h1>
        <p className="text-lg mb-8 max-w-xl mx-auto" style={{ ...bStyle, color: muted }}>
          Pick fonts, tune colors, and see your theme come alive on a real product page — then copy it straight into your project or AI agent.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <button className="px-7 py-3 rounded-xl text-base" style={{ backgroundColor: accentColor, ...bStyle, color: accentText }}>
            Start theming →
          </button>
          <span className="text-sm cursor-pointer" style={{ ...bStyle, color: accentColor }}>Browse presets</span>
        </div>
      </div>

      {/* Social Proof */}
      <div className="px-8 py-8" style={{ borderTop: `1px solid ${border}` }}>
        <p className="text-center uppercase tracking-widest mb-6" style={{ ...bStyle, color: muted, fontSize: "0.65rem" }}>
          Used by makers building at
        </p>
        <div className="flex items-center justify-center gap-8 flex-wrap">
          {["Product Hunt", "Indie Hackers", "Hacker News", "Ship30", "Buildspace"].map((brand) => (
            <span key={brand} className="text-base opacity-30" style={hStyle}>{brand}</span>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="px-8 py-14" style={{ borderTop: `1px solid ${border}` }}>
        <h2 className="text-center text-3xl mb-2" style={hStyle}>Style without the guesswork</h2>
        <p className="text-center mb-10" style={{ ...bStyle, color: muted }}>Everything you need to nail your product&apos;s visual identity.</p>
        <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {[
            { icon: "🔤", title: "103 Google Fonts", desc: "Browse every major typeface — display, serif, sans, mono, script — searchable and rendered live in the preview." },
            { icon: "🎨", title: "Full HSV Color Picker", desc: "Drag across a color field to find exactly the shade you want. No more hunting hex codes on other sites." },
            { icon: "📋", title: "Copy-ready Export", desc: "One click copies your theme as an AI prompt or CSS variables — paste it straight into your next project." },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="p-6 rounded-xl" style={{ backgroundColor: subtle, border: `1px solid ${border}` }}>
              <div className="text-2xl mb-3">{icon}</div>
              <h3 className="text-base mb-2" style={{ ...hStyle, fontSize: "1rem" }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ ...bStyle, color: muted, fontSize: "0.875rem" }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="px-8 py-14" style={{ borderTop: `1px solid ${border}` }}>
        <h2 className="text-center text-3xl mb-2" style={hStyle}>Makers love it</h2>
        <p className="text-center mb-10" style={{ ...bStyle, color: muted }}>Don&apos;t take our word for it.</p>
        <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {[
            { quote: "I spent way too long picking fonts before finding vibethemer. Now I lock in a theme in 5 minutes and move on.", name: "Alex M.", role: "Indie Hacker" },
            { quote: "The AI prompt export is genius. I paste it into Claude and my whole app gets styled in one go.", name: "Sara K.", role: "Solo Founder" },
            { quote: "Finally something that shows fonts in context, not just as names in a dropdown. Night and day difference.", name: "James R.", role: "Product Designer" },
          ].map(({ quote, name, role }) => (
            <div key={name} className="p-6 rounded-xl flex flex-col gap-4" style={{ backgroundColor: subtle, border: `1px solid ${border}` }}>
              <p className="text-sm flex-1" style={{ ...bStyle, color: textColor, opacity: 0.8, fontSize: "0.875rem" }}>
                &ldquo;{quote}&rdquo;
              </p>
              <div>
                <p className="text-sm" style={{ ...hStyle, fontSize: "0.875rem" }}>{name}</p>
                <p className="text-xs" style={{ ...bStyle, color: muted, fontSize: "0.75rem" }}>{role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="px-8 py-14" style={{ borderTop: `1px solid ${border}` }}>
        <h2 className="text-center text-3xl mb-2" style={hStyle}>Simple, honest pricing</h2>
        <p className="text-center mb-10" style={{ ...bStyle, color: muted }}>No subscriptions. No paywalls. Just ship.</p>
        <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {[
            { plan: "Free", price: "$0", desc: "Everything you need to explore.", features: ["103 fonts", "Full color picker", "8 curated presets", "CSS variables export"], highlighted: false },
            { plan: "Pro", price: "$9", desc: "For serious makers.", features: ["Everything in Free", "Save custom themes", "Shareable theme links", "Tailwind config export"], highlighted: true },
            { plan: "Team", price: "$29", desc: "For design-conscious teams.", features: ["Everything in Pro", "Team theme library", "Brand kit export", "Priority support"], highlighted: false },
          ].map(({ plan, price, desc, features, highlighted }) => (
            <div key={plan} className="p-6 rounded-xl flex flex-col gap-4"
              style={{ backgroundColor: highlighted ? accentColor : subtle, border: `1px solid ${highlighted ? accentColor : border}` }}>
              <div>
                <p className="text-xs uppercase tracking-widest mb-1"
                  style={{ ...bStyle, color: highlighted ? accentText : muted, opacity: 0.8, fontSize: "0.65rem" }}>{plan}</p>
                <p className="text-4xl" style={{ ...hStyle, color: highlighted ? accentText : textColor, fontSize: "2.25rem" }}>
                  {price}<span style={{ fontSize: "0.875rem", opacity: 0.6 }}>/mo</span>
                </p>
                <p className="text-sm mt-1" style={{ ...bStyle, color: highlighted ? accentText : muted, opacity: highlighted ? 0.75 : 1, fontSize: "0.875rem" }}>{desc}</p>
              </div>
              <ul className="space-y-2 flex-1">
                {features.map((f) => (
                  <li key={f} className="text-sm flex items-center gap-2"
                    style={{ ...bStyle, color: highlighted ? accentText : textColor, opacity: highlighted ? 0.9 : 0.75, fontSize: "0.875rem" }}>
                    <span style={{ color: highlighted ? accentText : accentColor }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-2.5 rounded-lg text-sm mt-2"
                style={{ backgroundColor: highlighted ? accentText : accentColor, ...bStyle, color: highlighted ? accentColor : accentText, fontSize: "0.875rem" }}>
                Get started
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="px-8 py-16" style={{ borderTop: `1px solid ${border}` }}>
        <div className="max-w-2xl mx-auto text-center rounded-2xl px-10 py-12"
          style={{ backgroundColor: hexToRgba(accentColor, 0.1), border: `1px solid ${hexToRgba(accentColor, 0.25)}` }}>
          <h2 className="text-4xl mb-4" style={hStyle}>Your vibe is waiting.</h2>
          <p className="text-base mb-8" style={{ ...bStyle, color: muted }}>
            Stop second-guessing your palette. Find a theme you love, copy the variables, and ship.
          </p>
          <button className="px-8 py-3 rounded-xl text-base"
            style={{ backgroundColor: accentColor, ...bStyle, color: accentText }}>
            Start theming for free →
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="px-8 py-6" style={{ borderTop: `1px solid ${border}` }}>
        <div className="flex items-center justify-between flex-wrap gap-4 max-w-4xl mx-auto">
          <span className="text-sm" style={{ ...hStyle, fontSize: "0.875rem" }}>vibethemer</span>
          <div className="flex gap-5">
            {["Privacy", "Terms", "Contact"].map((link) => (
              <span key={link} className="text-xs cursor-pointer" style={{ ...bStyle, color: muted, fontSize: "0.75rem" }}>{link}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Page() {
  const p = PRESETS[0];
  const [headingFont, setHeadingFont] = useState(p.heading);
  const [headingWeight, setHeadingWeight] = useState(p.headingWeight);
  const [headingLineHeight, setHeadingLineHeight] = useState(p.headingLineHeight);
  const [headingLetterSpacing, setHeadingLetterSpacing] = useState(p.headingLetterSpacing);
  const [bodyFont, setBodyFont] = useState(p.body);
  const [bodyWeight, setBodyWeight] = useState(p.bodyWeight);
  const [bodyLineHeight, setBodyLineHeight] = useState(p.bodyLineHeight);
  const [bodyLetterSpacing, setBodyLetterSpacing] = useState(p.bodyLetterSpacing);
  const [bgColor, setBgColor] = useState(p.bg);
  const [textColor, setTextColor] = useState(p.text);
  const [accentColor, setAccentColor] = useState(p.accent);
  const [activePreset, setActivePreset] = useState<string>(p.name);
  const [copiedBlock, setCopiedBlock] = useState<"prompt" | "css" | null>(null);

  const applyPreset = (preset: Preset) => {
    setHeadingFont(preset.heading); setHeadingWeight(preset.headingWeight);
    setHeadingLineHeight(preset.headingLineHeight); setHeadingLetterSpacing(preset.headingLetterSpacing);
    setBodyFont(preset.body); setBodyWeight(preset.bodyWeight);
    setBodyLineHeight(preset.bodyLineHeight); setBodyLetterSpacing(preset.bodyLetterSpacing);
    setBgColor(preset.bg); setTextColor(preset.text); setAccentColor(preset.accent);
    setActivePreset(preset.name);
  };

  const markCustom = () => setActivePreset("Custom");

  const lsDisplay = (v: number) => `${v > 0 ? "+" : ""}${v.toFixed(3)}em`;
  const lhDisplay = (v: number) => v.toFixed(2);

  const themePrompt = `Theme: ${activePreset}
Heading font: ${headingFont}
Heading weight: ${headingWeight}
Heading line height: ${headingLineHeight.toFixed(2)}
Heading letter spacing: ${lsDisplay(headingLetterSpacing)}
Body font: ${bodyFont}
Body weight: ${bodyWeight}
Body line height: ${bodyLineHeight.toFixed(2)}
Body letter spacing: ${lsDisplay(bodyLetterSpacing)}
Background: ${bgColor}
Text color: ${textColor}
Accent color: ${accentColor}`;

  const cssVars = `:root {
  --font-heading: '${headingFont}', sans-serif;
  --font-heading-weight: ${headingWeight};
  --font-heading-line-height: ${headingLineHeight.toFixed(2)};
  --font-heading-letter-spacing: ${lsDisplay(headingLetterSpacing)};
  --font-body: '${bodyFont}', sans-serif;
  --font-body-weight: ${bodyWeight};
  --font-body-line-height: ${bodyLineHeight.toFixed(2)};
  --font-body-letter-spacing: ${lsDisplay(bodyLetterSpacing)};
  --color-bg: ${bgColor};
  --color-text: ${textColor};
  --color-accent: ${accentColor};
}`;

  const copyBlock = async (content: string, type: "prompt" | "css") => {
    await navigator.clipboard.writeText(content);
    setCopiedBlock(type);
    setTimeout(() => setCopiedBlock(null), 1500);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f9fafb" }}>
      {/* Header */}
      <header className="bg-white px-6 py-4 sticky top-0 z-50" style={{ borderBottom: "1px solid #f0f0f0" }}>
        <div className="max-w-screen-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold text-gray-900 tracking-tight">✦ vibethemer</span>
            <span className="text-sm text-gray-400 hidden sm:block">Find your vibe. Ship your style.</span>
          </div>
          <span className="text-xs text-gray-400">{ALL_FONTS.length} fonts</span>
        </div>
      </header>

      <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-65px)]">

        {/* ── Left Panel ── */}
        <aside
          className="lg:w-[420px] xl:w-[460px] flex-shrink-0 bg-white overflow-y-auto lg:sticky lg:top-[65px] lg:max-h-[calc(100vh-65px)]"
          style={{ borderRight: "1px solid #f0f0f0" }}
        >
          <div className="p-6 space-y-7">

            {/* Presets */}
            <section>
              <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Presets</h2>
              <div className="grid grid-cols-2 gap-2">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => applyPreset(preset)}
                    className="relative p-3 rounded-xl text-left transition-all"
                    style={{
                      backgroundColor: preset.bg,
                      border: activePreset === preset.name ? "2px solid #6366f1" : "1.5px solid #e5e7eb",
                      boxShadow: activePreset === preset.name ? "0 0 0 3px rgba(99,102,241,0.1)" : "none",
                    }}
                  >
                    <div className="flex gap-1.5 mb-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: preset.accent }} />
                      <div className="w-3 h-3 rounded-full border" style={{ backgroundColor: preset.text, borderColor: isDark(preset.bg) ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)" }} />
                      <div className="w-3 h-3 rounded-full border" style={{ backgroundColor: preset.bg, borderColor: isDark(preset.bg) ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)" }} />
                    </div>
                    <span className="text-xs font-semibold" style={{ color: preset.text, fontFamily: `'${preset.heading}', sans-serif` }}>
                      {preset.name}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Fonts */}
            <section>
              <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Fonts</h2>

              {/* Heading */}
              <div className="mb-4 p-4 rounded-xl bg-gray-50 space-y-3" style={{ border: "1px solid #f0f0f0" }}>
                <FontPicker label="Heading" value={headingFont} onChange={(v) => { setHeadingFont(v); markCustom(); }} />
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs text-gray-500">Weight</label>
                    <span className="text-xs font-mono text-gray-600 bg-white border border-gray-200 px-1.5 py-0.5 rounded">{headingWeight}</span>
                  </div>
                  <div className="flex gap-1.5 flex-wrap">
                    {FONT_WEIGHTS.map((w) => (
                      <button key={w} onClick={() => { setHeadingWeight(w); markCustom(); }}
                        className="text-xs px-2 py-1 rounded-md transition-all"
                        style={{ backgroundColor: headingWeight === w ? "#6366f1" : "#f3f4f6", color: headingWeight === w ? "#fff" : "#6b7280", fontWeight: w }}>
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
                <SliderControl label="Line Height" value={headingLineHeight} min={0.9} max={2.0} step={0.05}
                  display={lhDisplay} onChange={(v) => { setHeadingLineHeight(v); markCustom(); }} />
                <SliderControl label="Letter Spacing" value={headingLetterSpacing} min={-0.1} max={0.2} step={0.005}
                  display={lsDisplay} onChange={(v) => { setHeadingLetterSpacing(v); markCustom(); }} />
              </div>

              {/* Body */}
              <div className="p-4 rounded-xl bg-gray-50 space-y-3" style={{ border: "1px solid #f0f0f0" }}>
                <FontPicker label="Body" value={bodyFont} onChange={(v) => { setBodyFont(v); markCustom(); }} />
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs text-gray-500">Weight</label>
                    <span className="text-xs font-mono text-gray-600 bg-white border border-gray-200 px-1.5 py-0.5 rounded">{bodyWeight}</span>
                  </div>
                  <div className="flex gap-1.5 flex-wrap">
                    {FONT_WEIGHTS.map((w) => (
                      <button key={w} onClick={() => { setBodyWeight(w); markCustom(); }}
                        className="text-xs px-2 py-1 rounded-md transition-all"
                        style={{ backgroundColor: bodyWeight === w ? "#6366f1" : "#f3f4f6", color: bodyWeight === w ? "#fff" : "#6b7280", fontWeight: w }}>
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
                <SliderControl label="Line Height" value={bodyLineHeight} min={1.0} max={2.5} step={0.05}
                  display={lhDisplay} onChange={(v) => { setBodyLineHeight(v); markCustom(); }} />
                <SliderControl label="Letter Spacing" value={bodyLetterSpacing} min={-0.05} max={0.2} step={0.005}
                  display={lsDisplay} onChange={(v) => { setBodyLetterSpacing(v); markCustom(); }} />
              </div>
            </section>

            {/* Colors */}
            <section>
              <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Colors</h2>
              <ColorPicker label="Background" value={bgColor} onChange={(v) => { setBgColor(v); markCustom(); }} />
              <ColorPicker label="Text" value={textColor} onChange={(v) => { setTextColor(v); markCustom(); }} />
              <ColorPicker label="Accent" value={accentColor} onChange={(v) => { setAccentColor(v); markCustom(); }} />
            </section>

            {/* Export */}
            <section>
              <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Export</h2>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-gray-700">AI Prompt</span>
                  <button onClick={() => copyBlock(themePrompt, "prompt")}
                    className="text-xs px-3 py-1 rounded-lg font-medium transition-all"
                    style={{ backgroundColor: copiedBlock === "prompt" ? "#dcfce7" : "#eef2ff", color: copiedBlock === "prompt" ? "#166534" : "#4338ca" }}>
                    {copiedBlock === "prompt" ? "✓ Copied!" : "Copy"}
                  </button>
                </div>
                <pre className="text-xs rounded-xl p-3 font-mono leading-relaxed whitespace-pre-wrap"
                  style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", color: "#475569" }}>
                  {themePrompt}
                </pre>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-gray-700">CSS Variables</span>
                  <button onClick={() => copyBlock(cssVars, "css")}
                    className="text-xs px-3 py-1 rounded-lg font-medium transition-all"
                    style={{ backgroundColor: copiedBlock === "css" ? "#dcfce7" : "#eef2ff", color: copiedBlock === "css" ? "#166534" : "#4338ca" }}>
                    {copiedBlock === "css" ? "✓ Copied!" : "Copy"}
                  </button>
                </div>
                <pre className="text-xs rounded-xl p-3 font-mono leading-relaxed whitespace-pre-wrap"
                  style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", color: "#475569" }}>
                  {cssVars}
                </pre>
              </div>
            </section>

          </div>
        </aside>

        {/* ── Right Panel: Preview ── */}
        <main className="flex-1 p-4 lg:p-6 bg-gray-100 overflow-auto">
          <div className="rounded-2xl overflow-hidden shadow-sm min-h-full">
            <MockPreview
              headingFont={headingFont} headingWeight={headingWeight}
              headingLineHeight={headingLineHeight} headingLetterSpacing={headingLetterSpacing}
              bodyFont={bodyFont} bodyWeight={bodyWeight}
              bodyLineHeight={bodyLineHeight} bodyLetterSpacing={bodyLetterSpacing}
              bgColor={bgColor} textColor={textColor} accentColor={accentColor}
            />
          </div>
        </main>

      </div>
    </div>
  );
}
