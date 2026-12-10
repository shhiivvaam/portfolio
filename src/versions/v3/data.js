import * as r from "@/data/resume";

// Adapts the shared resume data to v3's layout. "**text**" renders bold.
export const header = {
  name: r.contact.name,
  role: r.contact.role,
  phone: r.contact.phone,
  tel: r.contact.tel,
  email: r.contact.email,
  location: r.contact.location,
  pdf: "/Shivam_resume.pdf",
  links: ["LinkedIn", "Portfolio", "GitHub", "LeetCode", "Code360", "GFG"].map((l) => [l, r.social[l]]),
};

export const summary = r.summary;

export const experience = r.experience.map((e) => ({
  head: `${e.company} — ${e.time}`,
  sub: `${e.role}${e.detail ? ` ${e.detail}` : ""}, ${e.place}`,
  points: e.points,
}));

export const skills = r.skills;
export const education = r.education.map((e) => `**${e.name}**, ${e.info} — ${e.time}`);
export const certifications = r.certifications;
export const achievements = r.achievements;
export const leadership = r.leadership;
