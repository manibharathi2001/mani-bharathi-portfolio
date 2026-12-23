"use client";

import { useEffect, useRef, useState } from "react";

const sections = ["Home", "Work", "About", "Contact"];

export default function Header() {
  const [active, setActive] = useState("Home");
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const distance = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const bottom = window.scrollY >= distance - 2;
      const threshold = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const current = sections.filter(name =>
        (document.getElementById(name.toLowerCase())?.getBoundingClientRect().top ?? Infinity) <= threshold + 16
      );
      if(progress.current) progress.current.style.transform = "scaleX("+Math.min(1,Math.max(0,scrollY/distance))+")";
      setActive(bottom ? "Contact" : current.at(-1) ?? "Home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <header>
    <div className="wrap flex items-center justify-between">
      <a href="#home" aria-label="MB. Mani Bharathi V home" className="logo">MB<span>.</span></a>
      <nav aria-label="Main" className="flex">
        {sections.map(name => <a key={name} href={"#" + name.toLowerCase()}
          aria-current={name === active ? "location" : undefined}>{name}</a>)}
      </nav>
      <div className="availability hidden md:flex items-center gap-3"><i/>Open to opportunities</div>
    </div>
    <div className="reading" aria-hidden="true" ref={progress}/>
  </header>;
}
