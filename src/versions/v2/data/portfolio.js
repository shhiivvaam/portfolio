import * as r from "@/data/resume";

export const profile = {
  name: r.contact.name,
  role: r.contact.role,
  location: r.contact.location,
  email: r.contact.email,
  phone: r.contact.phone,
  tel: r.contact.tel,
  resume: "/Shivam_resume.pdf",
  hero: [
    "Hi, I'm Shivam Kumar.",
    "Software Engineer.",
    "Backend, distributed systems & cloud.",
  ],
  summary:
    "I build scalable backend services, distributed systems and cloud-native applications across e-commerce, cloud cost optimization, real-time streaming and AI-powered products. Strong foundation in system design, microservices and DSA. AWS Certified AI Practitioner and Cloud Practitioner. Open to Software Engineering, Cloud, AI and Forward Deployed Engineering roles.",
};

// Order matters: Dock uses links[0] (GitHub) and links[1] (LinkedIn).
export const links = ["GitHub", "LinkedIn", "LeetCode", "Code360", "GFG", "Twitter", "Instagram"]
  .map((label) => ({ label, href: r.social[label] }));

export const experience = r.experience.map((e) => ({
  ...e,
  role: e.detail ? `${e.role} ${e.detail}` : e.role,
  points: e.points.map(r.plain),
}));

export const projects = [
  {
    title: "Newsbite",
    info: "Full in-house managed news media platform.",
    live: "https://newsbite.in/",
    code: "https://github.com/shhiivvaam/Newsbite.git",
  },
  {
    title: "EdTech Platform",
    info: "Udemy-style course marketplace for instructors and students.",
    live: "https://studynotion-master.vercel.app/",
    code: "https://github.com/shhiivvaam/EdTech-Platform.git",
  },
  {
    title: "Farmers Friend",
    info: "Smart agriculture advisory app for crop yield and resource use.",
    live: "https://farmer-friends.netlify.app/",
    code: "https://github.com/shhiivvaam/Farmers_Friend",
  },
  {
    title: "AkhilyaVeda",
    info: "Patent project: doctors fetch patient reports via ID cards.",
    live: "https://shhiivvaam.github.io/akhilyaVeda",
    code: "https://github.com/AkhilyaVeda/akhilyaVeda",
  },
  {
    title: "Wijungle",
    info: "React dashboard visualizing backend data with multiple graphs.",
    live: "https://wijungle.netlify.app/",
    code: "https://github.com/shhiivvaam/wijungle",
  },
  {
    title: "Movies Library",
    info: "Auth, movie search and public/private playlists.",
    live: "https://fasal-movies-library.netlify.app/",
    code: "https://github.com/shhiivvaam/movies-library",
  },
];

export const skills = r.skills;
export const education = r.education;
export const certifications = r.certifications;
export const achievements = r.achievements.map(r.plain);
export const leadership = r.leadership.map(r.plain);
