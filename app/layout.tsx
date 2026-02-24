import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "vibethemer — Find your vibe. Ship your style.",
  description: "Font and color combination generator for indie makers.",
};

// Single-weight display/script fonts (no weight axis)
const DISPLAY_FONTS = new Set([
  "Anton", "Bebas Neue", "Black Ops One", "Boogaloo", "Graduate",
  "Great Vibes", "Indie Flower", "Kalam", "Lilita One", "Lobster",
  "Pacifico", "Paytone One", "Permanent Marker", "Racing Sans One",
  "Righteous", "Russo One", "Sacramento", "Satisfy", "Squada One",
  "Yellowtail", "Patrick Hand", "Caveat", "Dancing Script",
]);

const ALL_FONT_NAMES = [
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
];

const fontParams = ALL_FONT_NAMES.map((name) => {
  const encoded = name.replace(/ /g, "+");
  return DISPLAY_FONTS.has(name)
    ? `family=${encoded}`
    : `family=${encoded}:wght@300;400;500;600;700;800`;
}).join("&");

const GOOGLE_FONTS_URL = `https://fonts.googleapis.com/css2?${fontParams}&display=swap`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href={GOOGLE_FONTS_URL} rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
