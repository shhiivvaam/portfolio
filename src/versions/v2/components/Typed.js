import { useEffect, useRef, useState } from "react";

// Types `text` once scrolled into view. SSR renders full text (SEO / no-JS).
export default function Typed({ text, as: Tag = "span", className = "", cps = 38, delay = 0 }) {
  const ref = useRef(null);
  const [n, setN] = useState(text.length);
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false); // false until hydrated: CSS hides the SSR text so it doesn't flash

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      return;
    }
    setN(0);
    setReady(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let id;
    const t = setTimeout(() => {
      let i = 0;
      id = setInterval(() => {
        setN(++i);
        if (i >= text.length) clearInterval(id);
      }, 1000 / cps);
    }, delay);
    return () => {
      clearTimeout(t);
      clearInterval(id);
    };
  }, [started, text, cps, delay]);

  const typing = started && n < text.length;
  return (
    <Tag ref={ref} className={className} data-typed="" data-ready={ready ? "" : undefined}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      {typing && <span className="caret" aria-hidden="true" />}
      <span className="ghost" aria-hidden="true">{text.slice(n)}</span>
    </Tag>
  );
}
