import { ArrowDown, ArrowUp, ArrowUpRight, Download, Trophy } from "lucide-react";
import { FaGithub, FaLinkedin, FaBehance } from "react-icons/fa6";
import Header from "../components/Header";
import Studio from "../components/Studio";
import { CopyEmail } from "../components/Explore";
import { Project } from "../components/Project";
import { certifications, contact, projects, role, skills } from "../content/profile";

const profiles = [
  { name: "LinkedIn", href: contact.linkedin, Icon: FaLinkedin },
  { name: "GitHub", href: contact.github, Icon: FaGithub },
  { name: "Behance", href: contact.behance, Icon: FaBehance },
];

function SocialLinks() {
  return <div className="socials" role="group" aria-label="Social profiles">
    {profiles.map(({ name, href, Icon }) =>
      <a key={name} href={href} target="_blank" rel="noopener noreferrer">
        <Icon size={20} aria-hidden="true"/>{name}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )}
  </div>;
}

function Resume() {
  return <a href={contact.resume} download className="button">Résumé <Download size={18}/></a>;
}

export default function Home() {
  return <>
    <a className="skip" tabIndex={0} href="#main">Skip to content</a>
    <Header/>
    <main id="main" tabIndex={-1} className="wrap">
      <section id="home" aria-labelledby="name">
        <div className="intro">
          <p className="label">Software Developer</p>
          <h1 id="name">Mani<br/>Bharathi V<span>.</span></h1>
          <p className="summary">I build full-stack applications with React and Node.js, from AI code generators to college admissions assistants.</p>
          <div className="flex gap-3 flex-wrap">
            <a href="#work" tabIndex={0} className="button primary">View my work <ArrowDown size={18}/></a>
            <Resume/>
          </div>
          <SocialLinks/>
          <a className="build-link" href="#careerpilot">
            <span>Currently building</span> CareerPilot AI <ArrowDown size={15} aria-hidden/>
          </a>
        </div>
        <Studio/>
      </section>
      <section id="work" className="block-section" data-cue="work">
        <p className="label">01 / Work</p>
        <h2>Featured projects<span>.</span></h2>
        {projects.map(project => <Project key={project.slug} project={project}/>)}
        <section id="careerpilot" className="current-build" data-cue="building" aria-labelledby="careerpilot-title">
          <div>
            <p className="build-status">Currently building</p>
            <h3 id="careerpilot-title">CareerPilot AI</h3>
            <p>I’m building a tool to help graduates compare their résumé with a job description, see which skills match and decide what to learn next.</p>
          </div>
          <svg className="compass" viewBox="0 0 220 220" fill="none" aria-hidden="true">
            <circle cx="110" cy="110" r="103" stroke="currentColor" opacity=".24"/>
            <circle cx="110" cy="110" r="90" stroke="currentColor" strokeWidth="8" strokeDasharray="1 6.069"/>
            <circle cx="110" cy="110" r="74" stroke="currentColor" opacity=".4"/>
            <path d="M110 2v26M218 110h-26M110 218v-26M2 110h26" stroke="currentColor" strokeWidth="2"/>
            <g transform="rotate(36 110 110)">
              <path d="M110 37l22 73-22 73-22-73z" fill="currentColor" fillOpacity=".12" stroke="currentColor"/>
              <path d="M110 37l22 73H88z" fill="currentColor"/>
              <circle cx="110" cy="110" r="8" fill="#191821" stroke="currentColor" strokeWidth="2"/>
            </g>
          </svg>
        </section>
      </section>
      <section id="about" className="block-section" data-cue="about">
        <p className="label">02 / About</p>
        <h2>About me<span>.</span></h2>
        <p className="summary">I’m Mani Bharathi, a Software Developer with a background in Artificial Intelligence and Data Science. I turn real-world problems into intuitive, reliable digital experiences by combining full-stack development, UI/UX design, and AI. Driven by curiosity and a problem-solving mindset, I enjoy bringing ideas to life and building technology that makes a meaningful impact.</p>
        <h3>Education</h3>
        <p className="text-muted leading-relaxed mb-6">B.Tech in Artificial Intelligence and Data Science<br/>Kongunadu College of Engineering and Technology · 2025</p>
        <div className="bio">
          <section data-cue="experience" id="experience">
            <h3>Experience</h3>
            <p className="date">Mar – Apr 2026</p>
            <h4>{role}</h4>
            <p>Womb To 18 Foundation · Pune</p>
            <p>I turned the team’s wireframes and detailed designs into a donor dashboard and integrated Razorpay so donors could contribute online.</p>
          </section>
          <section data-cue="skills"><h3>Skills</h3>
            <dl>{skills.map(([group,items]) => <div key={group}><dt>{group}</dt><dd>{items}</dd></div>)}</dl>
          </section>
        </div>
        <h3 data-cue="certifications">Certifications</h3>
        <ul className="certs">{certifications.map(([name,issuer,year,url]) =>
          <li key={name}>{url ? <a href={url}>{name} <ArrowUpRight size={16}/></a> : <strong>{name}</strong>}
            <span>{issuer} · {year}</span></li>)}</ul>
        <section id="achievements" data-cue="achievements" aria-labelledby="awards-heading">
          <h3 id="awards-heading">Achievements</h3>
          <p>I’ve participated in technical events and hackathons. At Sri Eshwar College, I won two prizes.</p>
          <ul className="awards">
            <li>
              <Trophy aria-hidden="true" size={22}/>
              <strong>3rd prize</strong>
              <h4>Project Expo</h4>
            </li>
            <li>
              <Trophy aria-hidden="true" size={22}/>
              <strong>2nd prize</strong>
              <h4>Video Editing Competition</h4>
            </li>
          </ul>
        </section>
      </section>
      <section id="contact" className="block-section" data-cue="contact">
        <p className="label">03 / Contact</p>
        <h2>Let’s talk<span>.</span></h2>
        <p className="summary">I’m looking for software engineering and full-stack development roles.</p>
        <div className="flex flex-wrap items-center gap-4">
          <a className="button primary" href={"mailto:"+contact.email}>{contact.email} <ArrowUpRight size={17}/></a>
          <CopyEmail/>
          <Resume/>
        </div>
        <SocialLinks/>
      </section>
    </main>
    <footer className="wrap flex items-center justify-between">
      <span>Mani Bharathi V</span><a className="flex gap-2 items-center" href="#home">Back to top <ArrowUp size={16}/></a>
    </footer>
  </>;
}
