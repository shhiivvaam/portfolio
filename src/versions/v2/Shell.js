import Head from "next/head";
import { SITE } from "@/lib/site";
import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";
import { Special_Elite, Courier_Prime } from "next/font/google";
import Dock from "@/versions/v2/components/Dock";

const elite = Special_Elite({ subsets: ["latin"], weight: "400", variable: "--font-elite" });
const courier = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-courier" });

export default function App({ Component, pageProps }) {
  // Paint <html> too, so overscroll / rubber-banding matches the page.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("v2-root");
    return () => root.classList.remove("v2-root");
  }, []);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/images/favicon/shhiivvaam-favicon-black.png" />
        <meta name="author" content="Shivam Kumar" />
        <meta name="keywords" content="Shivam Kumar, Software Engineer, Backend, Distributed Systems, AWS, Java, Portfolio" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE}/`} />
        <meta property="og:title" content="Shivam Kumar | Software Engineer" />
        <meta property="og:description" content="Software Engineer building scalable backend services, distributed systems and cloud-native applications." />
        <meta property="og:image" content={`${SITE}/images/profile/main1.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <div className={`${elite.variable} ${courier.variable} app v2`}>
        <noscript><style>{".v2 [data-typed]{visibility:visible!important}"}</style></noscript>
        <Component {...pageProps} />
        <Dock />
        <Analytics />
      </div>
    </>
  );
}
