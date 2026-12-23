"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Check, ChevronLeft, ChevronRight, Code2, Copy, MessageCircle, MessagesSquare, MousePointerClick, X } from "lucide-react";
import { contact, projects } from "../content/profile";

const Open = createContext<(id: string) => void>(() => {});
export const Exploring = createContext(false);
const questions = [
  ["What roles are you looking for?", "I’m looking for software engineering and full-stack roles where I can build interfaces, APIs and AI features together.", "Contact me", "contact"],
  ["Which project should I try first?", "Try AppForge AI. I built the dashboard, protected project routes and connected Gemini so a developer can take a prompt all the way to downloadable code.", "Try AppForge AI", "appforge"],
  ["What did you build during your internship?", "I turned wireframes into a donor dashboard for Womb To 18 Foundation and connected Razorpay so donors could contribute online.", "See my experience", "experience"],
  ["What are you working on now?", "I’m building CareerPilot AI to help graduates compare their experience with a job description and decide what to learn next.", "See CareerPilot AI", "careerpilot"],
];

function Interview({close}: {close:()=>void}) {
  const [index, choose] = useState(0);
  const open = useContext(Open);
  const [,answer,label,slug] = questions[index];
  return <>
    <div className="answer" aria-live="polite">
      <img width={70} height={70} src="/models/mani-640.webp" alt=""/>
      <p key={index}>{answer}</p>
    </div>
    <div className="choices questions">
      {questions.map(([question],i)=><button key={question} aria-pressed={index===i} onClick={()=>choose(i)}>{question}</button>)}
    </div>
    {slug==="appforge" ? <button className="button primary" onClick={()=>open(slug)}>{label}<ArrowRight size={16}/></button> :
      <a className="button primary" href={"/#"+slug} onClick={close}>{label}<ArrowRight size={16}/></a>}
  </>;
}

function Builder() {
  const [title, edit] = useState("Build something useful");
  const [theme, change] = useState("Midnight");
  const [code, toggle] = useState(false);
  const color = theme==="Midnight" ? "#142049" : "#652d41";
  const text = title.trim() || "Your headline";
  const escaped = text.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  return <>
    <p>Customize a sample landing page and inspect its HTML.</p>
    <label>Headline<input maxLength={48} value={title} onChange={e=>edit(e.target.value)}/></label>
    <div className="choices">
      {["Midnight","Sunset"].map(t=><button key={t} aria-pressed={theme===t} onClick={()=>change(t)}>{t}</button>)}
      <button onClick={()=>toggle(!code)}><Code2 size={16}/>{code?"Preview":"View HTML"}</button>
    </div>
    {code ? <pre className="sample">{`<section style="background:${color}; color:white; text-align:center; padding:2rem">
  <h1>${escaped}</h1>
</section>`}</pre> :
      <div className="sample headline" style={{background:color}}><strong>{text}</strong></div>}
  </>;
}

const catalog = [
  ["Which computing courses can I study?", "The sample B.Tech catalog includes Computer Science & Engineering, Information Technology, and AI & Data Science."],
  ["How long is a B.Tech?", "The B.Tech programs in this catalog run for four years."],
  ["Can I study Computer Science after graduation?", "Yes. Computer Science is one of the M.Tech options, alongside VLSI Design and Structural Engineering."],
];

function Admissions() {
  const [item, set] = useState(0);
  return <>
    <p>Choose a question to explore the sample course catalog.</p>
    <div className="choices questions">{catalog.map(([q],i)=>
      <button key={q} aria-pressed={item===i} onClick={()=>set(i)}>{q}</button>)}</div>
    <div className="sample" aria-live="polite"><small>EduReach · Sample answer</small><p key={item}>{catalog[item][1]}</p></div>
  </>;
}

function Editor() {
  const [decision,set] = useState("Pending");
  return <>
    <p>Moderate a sample comment and see what readers would see.</p>
    <div className="sample">
      <small>Comment queue · {decision}</small>
      <p>“Could you share the code for this tutorial?”</p>
      <div className="choices">{["Approve","Hide","Reset"].map((action,i)=>
        <button key={action} onClick={()=>set(["Approved","Hidden","Pending"][i])}>{action}</button>)}</div>
    </div>
    <div className="reader" aria-live="polite"><small>Reader view</small>
      <p>{decision==="Approved"?"Could you share the code for this tutorial?":"No public comments yet."}</p>
    </div>
  </>;
}

export function Explore({children}: {children: ReactNode}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [id,set] = useState("");
  const index = projects.findIndex(p=>p.slug===id);
  const project = projects[index];
  function open(slug:string) {
    set(slug);
    const dialog=ref.current!;
    if(!dialog.open) dialog.showModal();
    dialog.scrollTop=0;
    dialog.querySelector("button")?.focus({preventScroll:true});
  }
  const close = () => ref.current?.close();
  return <Open.Provider value={open}>
    <Exploring.Provider value={Boolean(id)}>{children}</Exploring.Provider>
    <dialog ref={ref} aria-labelledby="explore-title" onClose={()=>set("")}
      onClick={e=>{if(e.target===e.currentTarget)close()}}>
      <div className="explorer">
        <button className="close" aria-label="Close" onClick={close}><X size={20}/></button>
        <small>{project ? "Interactive example · Runs locally" : "Quick Q&A · Choose a question"}</small>
        <h2 id="explore-title" aria-live="polite">{project?.name ?? "Ask Mani"}</h2>
        {id && (!project ? <Interview close={close}/> : <>
          <div key={id} className="example">
            {id==="appforge"?<Builder/>:id==="edureach"?<Admissions/>:<Editor/>}
          </div>
          <div className="example-actions">
            <a href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={15}/></a>
            <button aria-label="Previous example" onClick={()=>open(projects[(index+projects.length-1)%projects.length].slug)}><ChevronLeft/></button>
            <span>{index+1} / {projects.length}</span>
            <button aria-label="Next example" onClick={()=>open(projects[(index+1)%projects.length].slug)}><ChevronRight/></button>
          </div>
        </>)}
      </div>
    </dialog>
  </Open.Provider>;
}

export function TryProject({slug}: {slug:string}) {
  const open = useContext(Open);
  return <button className="try" onClick={()=>open(slug)} aria-haspopup="dialog"><MousePointerClick size={17}/>Try example</button>;
}

export function Ask() {
  const open=useContext(Open);
  return <button className="ask" aria-label="Ask Mani" onClick={()=>open("ask")} aria-haspopup="dialog"><MessageCircle size={17}/><span>Ask Mani</span></button>;
}

export function Orbit() {
  const open = useContext(Open);
  return <div className="orbit" role="group" aria-label="Interactive project examples">
    {projects.map(({name,slug},i)=>{
      const Icon=[Code2,MessagesSquare,BookOpen][i];
      return <button key={slug} className={"satellite s"+i} aria-label={"Try "+name} title={"Try "+name} aria-haspopup="dialog"
        onClick={()=>open(slug)}><Icon size={19}/><span>{name}</span></button>;
    })}
  </div>;
}

export function CopyEmail() {
  const [message,set]=useState("Copy email");
  return <button className="button" aria-live="polite" onClick={async()=>{
    try {await navigator.clipboard.writeText(contact.email);set("Copied");}
    catch {set("Select the address above");}
  }}>{message==="Copied"?<Check size={17}/>:<Copy size={17}/>}{message}</button>;
}
