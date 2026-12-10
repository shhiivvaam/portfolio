import { useEffect, useRef, useState } from "react";
import { profile, links } from "@/versions/v2/data/portfolio";

const I = {
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5" /></>,
  file: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M12 17v-6M9.5 13.5 12 11l2.5 2.5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  github: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></>,
  up: <path d="M12 19V5M5 12l7-7 7 7" />,
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {I[name]}
    </svg>
  );
}

export default function Dock() {
  const carriage = useRef(null);
  const [dark, setDark] = useState(false);
  const [date, setDate] = useState("");

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    setDate(new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }).toUpperCase());
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      carriage.current?.style.setProperty("--p", p.toFixed(4));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.theme = next ? "dark" : "light";
    setDark(next);
  };

  const gh = links[0].href;
  const li = links[1].href;
  return (
    <div className="dock">
      <div className="rail" ref={carriage}>
        <span className="rail-stop l" />
        <span className="rail-stop r" />
        <div className="carriage">
          <span className="typebar" />
          <span className="plate">SK</span>
        </div>
      </div>
      <div className="tools">
        <span className="date">{date}</span>
        <nav aria-label="Quick actions">
          <button onClick={toggle} aria-label="Toggle theme" title="Theme"><Icon name={dark ? "sun" : "moon"} /></button>
          <a href={profile.resume} target="_blank" rel="noreferrer" aria-label="Resume" title="Resume"><Icon name="file" /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email" title="Email"><Icon name="mail" /></a>
          <a href={gh} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Icon name="github" /></a>
          <a href={li} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Icon name="linkedin" /></a>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" title="Top"><Icon name="up" /></button>
        </nav>
      </div>
      <div className="status">{profile.role} · {profile.location} · open to work</div>
    </div>
  );
}
