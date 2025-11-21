import type { AppProps } from "next/app";
import "@/styles/globals.css";
import { cormorant, enSecondary, notoSans } from "@/libs/font";

export default function Home({ Component, pageProps }: AppProps) {
  return (
    <main
      className={`${notoSans.variable} ${cormorant.variable} ${enSecondary.variable}`}
    >
      <Component {...pageProps} />
    </main>
  );
}
