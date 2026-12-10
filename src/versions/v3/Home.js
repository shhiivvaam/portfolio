import Head from "next/head";
import {
  header, summary, experience, skills,
  education, certifications, achievements, leadership,
} from "./data";

const B = ({ t }) =>
  t.split("**").map((s, i) => (i % 2 ? <strong key={i}>{s}</strong> : s));

const List = ({ items }) => (
  <ul>{items.map((t) => <li key={t}><B t={t} /></li>)}</ul>
);

const Sep = () => <> | </>;

export default function Home() {
  return (
    <>
      <Head>
        <title>Shivam Kumar | Software Engineer</title>
        <meta name="description" content="Shivam Kumar, Software Engineer. Resume." />
      </Head>
      <main className="doc">
        <h1>{header.name}</h1>
        <p>{header.role}</p>
        <p>
          <a href={`tel:${header.tel}`}>{header.phone}</a>
          <Sep />
          <a href={`mailto:${header.email}`}>{header.email}</a>
          <Sep />
          {header.location}
        </p>
        <p>
          {header.links.map(([l, h], i) => (
            <span key={l}>
              {i > 0 && <Sep />}
              <a href={h} target="_blank" rel="noreferrer">{l}</a>
            </span>
          ))}
          <Sep />
          <a href={encodeURI(header.pdf)} target="_blank" rel="noreferrer">PDF</a>
        </p>

        <h2>Professional Summary</h2>
        <p>{summary}</p>

        <h2>Work Experience</h2>
        {experience.map((e) => (
          <section key={e.head}>
            <h3>{e.head}</h3>
            <p><em>{e.sub}</em></p>
            <List items={e.points} />
          </section>
        ))}

        <h2>Technical Skills</h2>
        <ul>
          {skills.map(([k, v]) => (
            <li key={k}><strong>{k}:</strong> {v}</li>
          ))}
        </ul>

        <h2>Education</h2>
        <List items={education} />

        <h2>Certifications</h2>
        <List items={certifications} />

        <h2>Achievements</h2>
        <List items={achievements} />

        <h2>Leadership</h2>
        <List items={leadership} />
      </main>
    </>
  );
}
