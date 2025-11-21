import { Noto_Sans_JP, Cormorant_Garamond, Oswald } from "next/font/google";

export const notoSans = Noto_Sans_JP({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ja-primary",
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-en-primary",
});

export const enSecondary = Oswald({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-en-secondary",
});
