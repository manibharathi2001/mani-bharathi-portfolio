"use client";

import dynamic from "next/dynamic";
import { Ask, Orbit, Exploring } from "./Explore";
import { Component, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { BadgeCheck, BookOpen, BriefcaseBusiness, Braces, Check, CodeXml, Construction,
  GraduationCap, Hand, Layers, Lightbulb, Mail, MessagesSquare, Pause, Play, Search, Trophy } from "lucide-react";

const Portrait = dynamic(() => import("./Portrait"), { ssr: false });
const cues = {
  home: [Hand, "Hello", "#7fa6ff", -.12, 0, 0],
  work: [Layers, "Selected work", "#8ba7ff", -.34, .06, -.03],
  appforge: [CodeXml, "AppForge AI", "#a697ff", -.43, .1, -.04],
  edureach: [MessagesSquare, "EduReach", "#ffa991", -.28, -.04, .07],
  "ai-blog": [BookOpen, "AI Blog", "#c6acff", -.39, .14, .04],
  building: [Construction, "CareerPilot AI", "#ffcb7d", -.23, .1, -.07],
  about: [GraduationCap, "About me", "#83bcff", -.1, -.06, .025],
  experience: [BriefcaseBusiness, "Experience", "#86c8fa", -.34, .02, 0],
  skills: [Braces, "Skills", "#91e2d5", -.24, .13, -.065],
  certifications: [BadgeCheck, "Certifications", "#95bdff", -.31, .015, .05],
  achievements: [Trophy, "Achievements", "#ffd486", -.16, -.08, -.045],
  contact: [Mail, "Get in touch", "#95e8bc", -.03, .012, .02],
  problem: [Search, "The problem", "#fcba92", -.35, .12, .06],
  solution: [Lightbulb, "What I built", "#afafff", -.23, -.06, -.05],
  result: [Check, "The result", "#95e8bc", -.1, .01, 0],
} as const;
type Cue = keyof typeof cues;

class Boundary extends Component<{ children: ReactNode; fail: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.fail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Studio({study=false}: {study?: boolean}) {
  const slot = useRef<HTMLDivElement>(null);
  const exploring = useContext(Exploring);
  const target = useRef({yaw:-.12, pitch:0, tilt:0, accent:"#7fa6ff", nod:0, turn:0});
  const drag = useRef<number | null>(null);
  const [section, select] = useState<Cue>("home");
  const [docked, dock] = useState(study);
  const [started, start] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, pause] = useState(false);
  const [failed, fail] = useState(false);
  const [enabled, enable] = useState(false);
  const [Icon, title, accent] = cues[section];

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {connection?: {saveData: boolean}}).connection;
    const update = () => {
      enable(!media.matches && !connection?.saveData && "WebGL2RenderingContext" in window);
      start(false);
      setReady(false);
    };
    update();
    media.addEventListener("change",update);
    return () => media.removeEventListener("change",update);
  }, []);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-cue]"));
    let current: Cue = "home";
    let frame = 0;
    const measure = () => {
      frame = 0;
      const compact = matchMedia("(max-width:959px)").matches;
      const slotBox = slot.current!.getBoundingClientRect();
      // Match the scroll endpoint to the fixed rail. Scale the canvas container
      // during travel so WebGL doesn't have to resize on every scroll event.
      const travel = Math.max(1,Math.min(slotBox.height*.8,innerHeight*.52));
      const fraction = Math.min(1,Math.max(0,scrollY/travel));
      const fixed = study || (compact ? slotBox.bottom <= 150 : fraction >= 1);
      const slotStyle = slot.current!.style;
      if (!study && !compact && !fixed && enabled && !paused) {
        const amount = fraction*fraction*(3-2*fraction);
        const width = Math.min(innerWidth*.26,355,innerHeight*.58);
        const top = innerHeight*.54-(width+44)/2;
        const right = document.documentElement.clientWidth-Math.max(innerWidth*.06,innerWidth*.5-600);
        const dy = scrollY+(top-slotBox.top-scrollY)*amount;
        slotStyle.setProperty("--travel", "translate("+(right-slotBox.right)*amount+"px,"+dy+"px) scale("+(1+(width/slotBox.width-1)*amount)+")");
      } else {
        slotStyle.removeProperty("--travel");
      }
      dock(fixed);
      if (fixed) target.current.turn=0;
      let cue: Cue = "home";
      const y = Math.max(175,innerHeight * .48);
      for (const node of nodes) {
        const box = node.getBoundingClientRect();
        if (box.top <= y) cue = node.dataset.cue as Cue;
      }
      const bottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      if (bottom) cue = study ? "result" : "contact";
      if (fixed && cue === "home") cue = "work";
      if (!fixed) cue = "home";
      if ((fixed || (!compact && scrollY > 12)) && enabled) start(true);
      const [,,color,yaw,pitch,tilt] = cues[cue];
      const progress = Math.min(1,Math.max(0,scrollY / Math.max(1,document.documentElement.scrollHeight-innerHeight)));
      const pose = target.current;
      pose.pitch = pitch + Math.sin(progress*30)*.038;
      pose.yaw = yaw + Math.sin(progress*23)*.04;
      pose.tilt = tilt;
      pose.accent = color;
      if (current !== cue) {
        pose.nod = cue === "achievements" || cue === "result" ? .18 : .075;
        select(cue);
        current = cue;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", schedule, { passive:true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
    };
  },[enabled,study,paused]);

  const available = enabled && !failed;
  const live = available && ready && !paused;
  const label = !started ? "Play 3D portrait" : !ready ? "Loading portrait…" : paused ? "Play animation" : "Pause animation";
  return <div ref={slot} className="portrait-slot">
    <figure className={docked ? "guide docked" : "guide"} data-section={section}
      style={{"--glow":accent} as React.CSSProperties}>
      <div className="art" role="img" aria-label="Stylized portrait of Mani Bharathi V"
        onPointerDown={e=>{
          if(!available || docked || paused) return;
          start(true);
          drag.current=e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onLostPointerCapture={()=>{drag.current=null;target.current.turn=0}}
        onPointerMove={e => {
          if (available && e.pointerType === "mouse") start(true);
          if (drag.current!==null && !docked) target.current.turn=Math.max(-.65,Math.min(.65,(e.clientX-drag.current)*.006));
        }}>
        <img src="/models/mani.webp" srcSet="/models/mani-640.webp 640w, /models/mani.webp 960w"
          sizes="(max-width: 767px) min(88vw, 420px), min(45vw, 600px)"
          width="960" height="960" alt="" fetchPriority="high" hidden={live}/>
        {available && started && <div className="model" aria-hidden="true" style={{opacity:live ? 1 : 0}}>
          <Boundary fail={()=>fail(true)}>
            <Portrait active={!paused && !exploring} pose={target} onReady={setReady} onFailure={fail}/>
          </Boundary>
        </div>}
      </div>
      {!docked && <Orbit/>}
      <figcaption>
        {docked && <span className="cue" key={section}><Icon size={20} aria-hidden/>{title}</span>}
        <Ask/>
        {available && <button type="button" aria-label={label} title={label}
          aria-disabled={started && !ready} onClick={()=>{if(!started) start(true); else if(ready) pause(!paused)}}>
          {live ? <Pause size={15}/> : <Play size={15}/>}{!docked && !started && "Play 3D"}
        </button>}
      </figcaption>
    </figure>
  </div>;
}
