import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "../../../content/profile";
import { ProjectLinks, Screenshot } from "../../../components/Project";
import Studio from "../../../components/Studio";
import { socialMetadata } from "../../../content/site";

type Props = {params: Promise<{slug: string}>};
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({slug}) => ({slug}));

async function getProject({params}: Props) {
  const {slug} = await params;
  return projects.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  return socialMetadata(project.name + " — Mani Bharathi V", project.summary, "/projects/" + project.slug);
}

export default async function CaseStudy(props: Props) {
  const project = await getProject(props);
  const next = projects[(projects.indexOf(project)+1)%projects.length];
  return <main className="wrap study" data-cue={project.slug}>
    <Studio study/>
    <Link className="story-link" href="/#work"><ArrowLeft size={18}/> All projects</Link>
    <h1>{project.name}<span>.</span></h1>
    <p className="summary">{project.summary}</p>
    <ProjectLinks project={project}/>
    <Screenshot project={project}/>
    {[["The problem",project.problem,"problem"],["What I built",project.contribution,"solution"],["The result",project.result,"result"]].map(([title,body,cue]) =>
      <section key={title} data-cue={cue}><h2>{title}</h2><p>{body}</p></section>)}
    <Link className="story-link" href={"/projects/"+next.slug}>Next project · {next.name} <ArrowRight size={18}/></Link>
  </main>;
}
