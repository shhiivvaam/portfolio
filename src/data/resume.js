// Single source of truth for resume content (v2 and v3 both read this).
// "**text**" marks bold; use plain() to strip it.
export const plain = (s) => s.replaceAll("**", "");

export const contact = {
  name: "Shivam Kumar",
  role: "Software Engineer",
  location: "Bengaluru, Karnataka",
  email: "life.shivam2394@gmail.com",
  phone: "+91 987-196-5342",
  tel: "+919871965342",
};

export const social = {
  GitHub: "https://github.com/shhiivvaam",
  LinkedIn: "https://www.linkedin.com/in/shhiivvaam",
  LeetCode: "https://leetcode.com/shhiivvaam/",
  Code360: "https://www.naukri.com/code360/profile/shhiivvaam",
  GFG: "https://www.geeksforgeeks.org/profile/shhiivvaam?tab=activity",
  Twitter: "https://twitter.com/shhiivvaam_",
  Instagram: "https://www.instagram.com/shhiivvaam/",
  Portfolio: "https://shhiivvaam.ambaycapital.com/",
};

export const summary =
  "Software Engineer building scalable backend services, distributed systems and cloud-native applications, with experience across e-commerce, cloud cost optimization, real-time streaming and AI-powered products. Proficient in Java, Python, TypeScript, Node.js, Spring Boot, AWS and Docker, with a strong foundation in system design, microservices and data structures & algorithms. AWS Certified AI Practitioner and Cloud Practitioner. Targeting Software Engineering, Cloud, AI and Forward Deployed Engineering roles.";

export const experience = [
  {
    company: "Flipkart",
    role: "Software Engineer (Contractor)",
    time: "Mar 2026 – Present",
    place: "Bengaluru",
    points: [
      "Drive **post-order flows** and own the **Agent Portal** end to end across **6 verticals** (Minutes, Food, Grocery, Blue, Digital Goods and Insurance), covering returns, refunds, cancellations and inspection assistance.",
      "Engineered a server-driven, configurable **Incident Management System** so support agents can track, update and act on post-order customer issues, cutting average resolution time by **35%**.",
      "Built **Drishti Lens**, a log analysis tool for on-call engineers that analyzes client and server logs across 3xx/4xx/5xx errors to pinpoint the failing downstream service behind feature issues and alert the owning team, cutting investigation time by **85%**.",
    ],
  },
  {
    company: "Astuto",
    role: "Associate Software Engineer",
    time: "Mar 2025 – Sep 2025",
    place: "Bengaluru",
    points: [
      "Analyzed **10+** AWS cost-watchers and analyzers metrics data to surface insights about achieved and potential savings for customers.",
      "Launched an internal **Ticketing Portal** for bugs, progress and service enhancements, improving resolution efficiency by **70%**.",
      "Automated **S3 insights** that flag old-versioned and low-access buckets and trigger Glacier transitions, cutting storage cost by up to **40%**.",
    ],
  },
  {
    company: "Whatbytes",
    role: "Backend Developer",
    time: "Aug 2024 – Feb 2025",
    place: "Bengaluru",
    points: [
      "Architected a **live event streaming platform** with adaptive bit-rate streaming, live translation, subtitles in **10+ languages** and live chat.",
      "Developed an **automated web scraper** extracting **1M+ business records/month** with data validation and de-duplication.",
      "Created an **AI-powered website generator** that delivers deployable sites in **under 60 seconds** with on-the-fly edits.",
    ],
  },
  {
    company: "EVG Software Solutions",
    role: "Software Developer Intern",
    time: "Feb 2024 – Jul 2024",
    place: "Gurgaon",
    points: [
      "Delivered a **real-time user analytics tool** with event-level tracking and **90%** user activity coverage.",
      "Re-engineered **bulk member upload** to ingest CSV files directly into the database, improving user data upload speed by **60%**.",
      "Implemented **recurring-payment subscriptions** for variable pricing, increasing user retention by **37%**.",
    ],
  },
  {
    company: "Pentest Harbour / Zoca AI",
    role: "Freelance Software Developer",
    detail: "(Pentest Harbour: Sep 2022 – May 2023 · Zoca AI: Jun 2023 – Jan 2024)",
    time: "Sep 2022 – Jan 2024",
    place: "Remote",
    points: [
      "Led development of a scalable **e-learning platform** managing **250+ recorded lectures** and **17+ daily uploads**.",
      "Shipped **3 portals** (Admin, Instructor, Student) with payments, OTP verification, email and review services.",
      "Built **IP rotation + adaptive throttling** across **500+ proxies**, cutting block rate from **18%** to under **2%** while sustaining **10K requests/min**.",
    ],
  },
];

export const skills = [
  ["Languages", "Java, Python, C++, JavaScript, TypeScript, SQL, HTML, CSS"],
  ["Backend & Frameworks", "Node.js, NestJS, Express, IntentJS, Spring Boot, Flask, Django, GraphQL, WebRTC"],
  ["Frontend & Mobile", "React, Next.js, Redux, jQuery, Flutter, React Native, Electron, Android Studio, Xcode, Material UI, Tailwind, Bootstrap"],
  ["Cloud, DevOps & Tools", "AWS, GCP, Docker, Kubernetes, Git, CI/CD, CircleCI, Firebase, Jest, Postman, ApiDog, Burp Suite, Charles Proxy"],
  ["Databases & Analytics", "MongoDB, MySQL, PostgreSQL, Redis, Firestore, ClickHouse, DBeaver, Superset, Metabase, WebEngage"],
  ["AI / ML & Data", "Generative AI, TensorFlow, Keras, Scikit-learn, OpenCV, Pandas, NumPy, Matplotlib, Seaborn"],
  ["Core", "System Design, Microservices, Data Structures & Algorithms, OOP"],
];

export const education = [
  { name: "GLA University", info: "B.Tech in Computer Science and Engineering (AI & ML), CGPA 8.2", time: "Aug 2021 – Jul 2025" },
  { name: "Delhi Public School", info: "Class XII, 90%", time: "May 2021" },
];

export const certifications = [
  "AWS Certified AI Practitioner (AIF-C01)",
  "AWS Certified Cloud Practitioner (CLF-C01, CLF-C02)",
  "Google Advanced Data Analytics",
  "Google Cloud Big Data and ML Fundamentals",
  "Microsoft Azure AI Essentials, Azure Security Essentials",
  "Data Science with Generative AI",
  "Microservices: Design Patterns",
  "System Design & Fundamentals",
];

export const achievements = [
  "**Top rank** among 5000 participants in 4 coding competitions, Code360",
  "**First place** among 200, Code N Hunt 2.0, GLA University",
  "**Won** Technical Project Presentation among 160, IBM, GLA University",
  "**Finalist**, National Hackathon: Flipkart Grid 5.0",
  "**Finalist**, GLATHON Hackathon, GLA University",
];

export const leadership = [
  "**Teaching Assistant**, Code360: resolved doubts of **230+ students**",
  "**Mentor**, Full Stack Web Development: guided **140+ students**",
  "**Head of Technical Dept.**, Code Busters Club, GLA University",
  "**Head of Organising Team**, TEDx GLAU, GLA University",
  "Coordinated **3 events, 2 awareness programs** (GFG, E-Cell)",
];
