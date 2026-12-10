import Head from "next/head";
import Typed from "@/versions/v2/components/Typed";
import {
  profile, links, experience, projects, skills,
  education, certifications, achievements, leadership,
} from "@/versions/v2/data/portfolio";

function Section({ no, title, children }) {
  return (
    <section className="sec">
      <Typed as="h2" className="h2" text={`${no} — ${title}`} cps={45} />
      {children}
    </section>
  );
}

const List = ({ items }) => (
  <ul className="list">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

export default function Home() {
  return (
    <>
      <Head>
        <title>Shivam Kumar | Software Engineer</title>
        <meta name="description" content="Shivam Kumar, Software Engineer building scalable backend services, distributed systems and cloud-native apps." />
      </Head>

      <header className="top">
        <span className="mark">SK</span>
        <span className="brand">SHIVAM KUMAR</span>
        <span className="top-r">Bengaluru ●</span>
      </header>

      <main className="paper">
        <div className="hero">
          <Typed as="h1" className="h1" text={profile.hero[0]} />
          <Typed as="p" className="lead" text={profile.hero[1]} delay={900} />
          <Typed as="p" className="lead soft" text={profile.hero[2]} delay={1500} cps={48} />
          <p className="reach">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
            ))}
            <a href={`mailto:${profile.email}`}>Email</a>
          </p>
        </div>

        <Section no="01" title="About">
          <p className="body">{profile.summary}</p>
        </Section>

        <Section no="02" title="Experience">
          {experience.map((e) => (
            <article className="job" key={e.company}>
              <div className="row">
                <h3>{e.company}</h3>
                <span className="soft">{e.time}</span>
              </div>
              <div className="row soft"><em>{e.role}</em><span>{e.place}</span></div>
              <List items={e.points} />
            </article>
          ))}
        </Section>

        <Section no="03" title="Projects">
          <ul className="proj">
            {projects.map((p) => (
              <li key={p.title}>
                <div className="row">
                  <h3>{p.title}</h3>
                  <span className="soft">
                    <a href={p.live} target="_blank" rel="noreferrer">live</a>{" / "}
                    <a href={p.code} target="_blank" rel="noreferrer">code</a>
                  </span>
                </div>
                <p className="soft">{p.info}</p>
              </li>
            ))}
          </ul>
          <p className="soft more">
            More on <a href={links[0].href} target="_blank" rel="noreferrer">GitHub</a>.
          </p>
        </Section>

        <Section no="04" title="Skills">
          <dl className="skills">
            {skills.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </Section>

        <Section no="05" title="Education">
          {education.map((e) => (
            <div className="row edu" key={e.name}>
              <span><strong>{e.name}</strong>, {e.info}</span>
              <span className="soft">{e.time}</span>
            </div>
          ))}
        </Section>

        <Section no="06" title="Certifications">
          <List items={certifications} />
        </Section>

        <Section no="07" title="Achievements & Leadership">
          <List items={achievements} />
          <List items={leadership} />
        </Section>

        <Section no="08" title="Contact">
          <p className="body">
            Open to Software Engineering, Cloud, AI and Forward Deployed Engineering roles.
          </p>
          <p className="body">
            <a href={`mailto:${profile.email}`}>{profile.email}</a><br />
            <a href={`tel:${profile.tel}`}>{profile.phone}</a><br />
            <a href={profile.resume} target="_blank" rel="noreferrer">Download résumé</a>
          </p>
        </Section>
      </main>
    </>
  );
}
