import "./About.css";
import { FiCalendar } from "react-icons/fi";
import vrboost from "../../assets/vrboost.jpg";

const EXPERIENCE = [
  {
    company: "VR Boost Agency",
    role: "Full-Stack Developer — Node.js, React & AI Integrations",
    period: "Sep 2026 – Nov 2026",
    meta: "Full-time · Casablanca, Morocco · On-site",
    logoImg: vrboost,
    highlights: [
      "Built a platform made of 3 apps, all in Next.js 16, React 19 and TypeScript: the main marketing website, a Studio app with experiences, marketplace and booking, and a Payload CMS dashboard with its API.",
      "Designed the CMS data model in Payload CMS on PostgreSQL, covering products, demos, projects, case studies, industries, insights, leads, media, users and roles.",
      {
        text: "Built interactive 3D and immersive demos:",
        sub: [
          "Matterport SDK virtual tours",
          "A Three.js 3D lab and a 3D CGI furniture configurator",
          "An AR navigation lab (WebXR) and a VR lab",
          "360° immersive video",
        ],
      },
      "Built \"Hub & Avatar\", a multi-user virtual tour with live video, audio and chat (LiveKit), avatars and group sessions.",
      "Built a Studio invitation system: signed private links that expire after one hour, can be revoked or reissued, use secure HTTP-only cookies and are restricted to admins.",
      "Built the lead and booking flows: demo, quote and contact forms connected to the CMS, plus Google Calendar scheduling, email notifications (Nodemailer) and webhooks.",
      "Built an e-commerce marketplace with a product catalogue, product pages and quote requests.",
      "Built a 3D capture booking flow with floor plan, BIM and CAD options.",
      "Added French and English support with a language switcher.",
      "Handled SEO: metadata, Open Graph, JSON-LD structured data, sitemap, robots.txt and llms.txt, plus Google Analytics and Google Tag Manager.",
      "Set up DevOps: multi-stage Docker builds, Docker Compose, Dokploy deployment on a VPS, GitHub Actions CI and image releases to GHCR, health checks, database migrations and environment validation scripts.",
      "Ran a security and deployment review: CORS/CSRF hardening, rate limiting, safe admin bootstrap and access-control checks.",
    ],
  },
  {
    company: "ARH Media",
    role: "React Native Developer Intern",
    period: "Jan 2026 – Feb 2026",
    logo: "📱",
    highlights: [
      "1-month internship at ARH Media agency — Béni Mellal.",
      "Built a React Native mobile application during the training period.",
      "Worked across marketing digital, web development, and digital communication domains.",
      "Recognized for seriousness, motivation, and strong team integration.",
    ],
  },
  {
    company: "Freelancer",
    role: "Full-Stack Developer",
    period: "2024 – Present",
    logo: "💼",
    highlights: [
      "Developed client websites using MERN stack, WordPress, and Shopify.",
      "Integrated payment processors and managed end-to-end project delivery.",
      "Handled project scoping, communication, and deployment autonomously.",
    ],
  },
  {
    company: "M5 TECH SARL AU",
    role: "Web Developer — Technical Department",
    period: "2023 – 2024",
    logo: "🏢",
    highlights: [
      "Front-end development: UI implementation and responsive design.",
      "Back-end development: server-side logic and REST API building.",
      "Web integration: templates, components, and feature integration.",
      "Analysis & solution design: requirements gathering and technical planning.",
      "Database architecture, management, structure consistency, and updates.",
    ],
  },
  {
    company: "Services Online",
    role: "Digital Content Creator",
    period: "2022 – 2023",
    logo: "✍️",
    highlights: [
      "Created SEO-optimized blog content on nutrition and alimentation topics.",
      "Applied keyword research, content optimization tools, and analytics.",
      "Produced video and slide content for Facebook and TikTok to drive traffic.",
    ],
  },
  {
    company: "Giant Computer",
    role: "Computer Network Technician",
    period: "March – June 2018",
    logo: "🖥️",
    highlights: [
      "Installed, configured, and maintained computer systems and networking equipment.",
      "Set up CCTV wiring, camera monitoring systems, and peripheral devices.",
      "Managed IT inventory and resolved hardware issues.",
    ],
  },
  {
    company: "MenaraHolding — Marrakech",
    role: "Computer Network Technician",
    period: "Aug 2017 – Jan 2018",
    logo: "🌐",
    highlights: [
      "Provided helpdesk technical support to internal users.",
      "Conducted ISO 27001 information security training sessions.",
      "Installed and configured FTTH networks and network printers.",
    ],
  },
];

export default function About() {
  return (
    <div>
      <div className="exp-list">
        {EXPERIENCE.map((job, i) => (
          <div className="exp-card" key={i}>
            <div className="exp-header">
              <div className="exp-logo">
                {job.logoImg ? (
                  <img src={job.logoImg} alt={`${job.company} logo`} />
                ) : (
                  job.logo
                )}
              </div>
              <div className="exp-info">
                <div className="exp-top">
                  <span className="exp-company">{job.company}</span>
                  <span className="exp-period">
                    <FiCalendar size={11} /> {job.period}
                  </span>
                </div>
                <span className="exp-role">{job.role}</span>
                {job.meta && <span className="exp-meta">{job.meta}</span>}
              </div>
            </div>
            <ul className="exp-highlights">
              {job.highlights.map((h, j) =>
                typeof h === "string" ? (
                  <li key={j}>{h}</li>
                ) : (
                  <li key={j}>
                    {h.text}
                    <ul className="exp-sub">
                      {h.sub.map((s, k) => (
                        <li key={k}>{s}</li>
                      ))}
                    </ul>
                  </li>
                )
              )}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
