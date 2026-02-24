# vibethemer — SPEC

A style/theme generator for indie makers. Visit the site, find font + color combos you love, preview them on a realistic mock page, and copy your theme to use anywhere.

---

## Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Fonts:** Google Fonts via `next/font/google`
- **No backend. No DB. No login.**

---

## Core Features

### 1. Font Pickers
- **Header font** — dropdown of curated Google Fonts (see list below)
- **Body font** — separate dropdown

### 2. Color Pickers
- **Background color** — color swatch grid + hex input
- **Text color** — same
- **Accent color** — same (used for buttons, highlights)

### 3. Curated Presets
Pre-made theme combos users can click to apply as a starting point, then tweak.

Presets:
1. **Dark Minimal** — bg: #0A0A0A, text: #F5F5F5, accent: #3B82F6 | header: Inter, body: Inter
2. **Warm Startup** — bg: #FDF6EC, text: #2D1B0E, accent: #F97316 | header: Fraunces, body: DM Sans
3. **Clean SaaS** — bg: #FFFFFF, text: #1E1E2E, accent: #6366F1 | header: Plus Jakarta Sans, body: Inter
4. **Retro Pop** — bg: #FAFB0B, text: #111111, accent: #E53E3E | header: Space Grotesk, body: Syne
5. **Soft Pastel** — bg: #F0EBFF, text: #2D1B69, accent: #EC4899 | header: Playfair Display, body: Nunito
6. **Midnight Green** — bg: #0D1F16, text: #E8F5E9, accent: #22C55E | header: DM Serif Display, body: DM Sans
7. **Corporate Blue** — bg: #F8FAFC, text: #0F172A, accent: #2563EB | header: Manrope, body: Manrope
8. **Earthy Mono** — bg: #F5F0E8, text: #3B2F1E, accent: #B45309 | header: Lora, body: Source Serif 4

### 4. Live Preview
A realistic mock product page that updates in real-time as user changes values. The mock should look like a real SaaS landing page and include:
- **Navbar** — logo (product name placeholder), nav links, CTA button (accent color)
- **Hero section** — big heading (header font), subtext (body font), primary CTA button (accent), secondary text link
- **Features row** — 3 feature cards with icon, title (header font), description (body font)
- **Footer** — simple footer with product name

### 5. Copy Options

**A. Individual values** — small copy icon next to each value (hex codes, font names)

**B. Theme Prompt block** — a copyable text block formatted for AI agents:
```
Theme: [Preset Name or "Custom"]
Heading font: [Font Name]
Body font: [Font Name]
Background: [hex]
Text color: [hex]
Accent color: [hex]
```
With a single "Copy theme prompt" button.

**C. CSS Variables block** — copyable CSS:
```css
:root {
  --font-heading: '[Font Name]', sans-serif;
  --font-body: '[Font Name]', sans-serif;
  --color-bg: #hex;
  --color-text: #hex;
  --color-accent: #hex;
}
```

---

## Font List (curated Google Fonts)

**Header fonts:**
Inter, Plus Jakarta Sans, Manrope, Space Grotesk, Syne, Fraunces, Playfair Display, DM Serif Display, Lora, Cormorant Garamond, Outfit, Bebas Neue, Raleway

**Body fonts:**
Inter, DM Sans, Nunito, Source Serif 4, Manrope, Lato, Syne, Plus Jakarta Sans, Roboto, Open Sans

---

## Color Palette (preloaded swatches)

Offer a grid of ~24 curated swatches for each color picker, plus a hex input for custom colors.

Include a mix of:
- Neutrals: #000000, #111111, #1E1E2E, #FFFFFF, #F5F5F5, #F8FAFC, #F0EBFF, #FDF6EC, #F5F0E8
- Blues/Indigos: #3B82F6, #6366F1, #2563EB, #0EA5E9
- Greens: #22C55E, #10B981, #4ADE80
- Oranges/Reds: #F97316, #E53E3E, #EF4444, #B45309
- Pinks/Purples: #EC4899, #A855F7, #8B5CF6
- Yellows: #FAFB0B, #FACC15, #FDE68A

---

## Layout

Two-column layout on desktop:
- **Left panel** (~40% width) — controls (presets, font pickers, color pickers, copy section)
- **Right panel** (~60% width) — live mock preview

On mobile: stacked (controls on top, preview below).

---

## UX Details

- Active preset is highlighted
- Changing any control deselects the preset (marks theme as "Custom")
- Font changes reflect immediately in the preview using `next/font` or CSS `font-family` injection
- Color changes reflect immediately via CSS custom properties
- Smooth transitions on color/font changes (100ms)
- Copy buttons show a brief "Copied!" confirmation (1.5s)
- Site header: "vibethemer" wordmark, tagline: "Find your vibe. Ship your style."

---

## Branding

- Site name: **vibethemer**
- Tagline: "Find your vibe. Ship your style."
- Favicon: simple ✦ or 🎨 emoji favicon
- No dark/light mode toggle needed (the preview IS the theme explorer)

---

## Out of Scope (for now)

- User accounts / saving themes
- Sharing themes via URL (nice future feature)
- Tailwind config export
- Image/gradient support
