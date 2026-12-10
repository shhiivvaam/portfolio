import Head from "next/head";
import { SITE } from "@/lib/site";
import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";
import { Newsreader, Figtree } from "next/font/google";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", adjustFontFallback: false });
const sans = Figtree({ subsets: ["latin"], variable: "--font-sans" });

export default function App({ Component, pageProps }) {
  // Paint <html> too, so overscroll / rubber-banding matches the page.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("v3-root");
    return () => root.classList.remove("v3-root");
  }, []);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/images/favicon/shhiivvaam-favicon-black.png" />
        <meta name="author" content="Shivam Kumar" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE}/`} />
        <meta property="og:image" content={`${SITE}/images/profile/main1.jpg`} />
        <meta property="og:title" content="Shivam Kumar | Software Engineer" />
        <meta property="og:description" content="Software Engineer building scalable backend services, distributed systems and cloud-native applications." />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <div className={`${serif.variable} ${sans.variable} v3`}>
        <Component {...pageProps} />
        <Analytics />
      </div>
    </>
  );
}
