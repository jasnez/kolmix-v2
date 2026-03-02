/**
 * Spice Warmth paleta – referenca za JS/TS (npr. grafovi, inline stilovi).
 * Primarni izvor istine za Tailwind je sada CSS: app/globals.css @theme (Tailwind v4).
 */
export const colors = {
  primary: "#C23B22",     // Paprika Red – CTA, navigacija, logo
  secondary: "#D4870E",   // Turmeric Gold – akcenti, hover, highlights
  accent1: "#5B8C3E",     // Herb Green – svježina, novi proizvodi
  accent2: "#8B4E2A",     // Cinnamon Brown – toplina, premium
  dark: "#1C1410",        // Dark Roast – tamna pozadina, tekst, footer
  light: "#FBF5EC",       // Cream Spice – svjetla pozadina, kartice
  neutral: "#F0E6D4",    // Warm Sand – sekundarna pozadina
  text: "#3D2E1F",       // Espresso – body tekst
  footer: "#12100E",     // Tamni footer
} as const;

export const gradients = {
  brand: "linear-gradient(135deg, #C23B22 0%, #D4870E 50%, #8B4E2A 100%)",
  body: "linear-gradient(180deg, #FBF5EC 0%, #F0E6D4 100%)",
} as const;
