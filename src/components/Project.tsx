import { ArrowUpRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import { TryProject } from "./Explore";
import { contact, projects } from "../content/profile";

type Props = { project: typeof projects[number] };

export function Screenshot({project}: Props) {
  return <div className={"shot " + project.slug}>
    <img src={"/projects/" + project.slug + ".webp"}
      srcSet={`/projects/${project.slug}-640.webp 640w, /projects/${project.slug}.webp 1264w`}
      sizes="(max-width: 840px) 78vw, (max-width: 1400px) 40vw, 600px"
      alt={project.alt} width={1264} height={748} loading="lazy"/>
  </div>;
}

export function ProjectLinks({project}: Props) {
  return <div className="links">
    <TryProject slug={project.slug}/>
    <a href={project.demo} aria-label={project.name + " live demo"}>Live demo <ArrowUpRight/></a>
    <a href={contact.github + "/" + project.repo} aria-label={project.name + " on GitHub"}>GitHub <ArrowUpRight/></a>
  </div>;
}

export function Project({project}: Props) {
  const href = "/projects/" + project.slug;
  return <article className="project" data-cue={project.slug}>
    <Link href={href} aria-label={"Read about " + project.name}><Screenshot project={project}/></Link>
    <div>
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
      <ul className="tags">{project.stack.map(skill => <li key={skill}>{skill}</li>)}</ul>
      <Link href={href} className="story-link" aria-label={"View case study for " + project.name}>View case study <ArrowRight size={18}/></Link>
      <ProjectLinks project={project}/>
    </div>
  </article>;
}
