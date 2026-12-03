import { Estedad, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const estedad = Estedad({
  variable: "--font-estedad",
  subsets: ["arabic", "latin"],
});

/** Class names that expose every font as a CSS variable on <html>. */
export const fontVariables = [
  plexSans.variable,
  plexMono.variable,
  estedad.variable,
].join(" ");
