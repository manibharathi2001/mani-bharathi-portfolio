export const contact = {
  email: "manibharathi8005@gmail.com",
  github: "https://github.com/manibharathi2001",
  linkedin: "https://www.linkedin.com/in/manibharathi20/",
  behance: "https://www.behance.net/manibharathi37",
  resume: "/Mani-Bharathi-V-Resume.pdf",
};

export const projects = [
  {
    slug: "appforge", name: "AppForge AI", repo: "AppForge-AI",
    demo: "https://app-forge-ai-8ix4.vercel.app/",
    alt: "AppForge AI prompt field for describing a web app",
    stack: ["React", "Express", "MongoDB", "Gemini"],
    summary: "Describe a web app in plain English, preview the result and download the generated code.",
    problem: "Testing an idea for a web app usually starts with setting up a project and writing boilerplate. I wanted to make the first prototype easier to reach.",
    contribution: "I built a React dashboard for managing projects, added authentication to the Express API and connected the builder to Gemini. The builder displays the generated code alongside a preview.",
    result: "Developers can evaluate a prototype in the browser and take the HTML and JavaScript into their own editor.",
  },
  {
    slug: "edureach", name: "EduReach", repo: "EduReach-Agentic-Chatbot",
    demo: "https://edu-reach-agentic-chatbot.vercel.app/",
    alt: "EduReach college homepage with its chat launcher",
    stack: ["TypeScript", "React", "LangChain", "Vapi"],
    summary: "A college admissions assistant that answers student questions through chat and voice.",
    problem: "Applicants often have to search several pages to compare courses, check admissions information and learn about campus life.",
    contribution: "I built the chat interface in React and TypeScript and connected it to an Express backend. LangChain retrieves relevant college information for Gemini, and Vapi provides a voice option.",
    result: "Students can ask follow-up questions in the chat or switch to a voice conversation from the same college website.",
  },
  {
    slug: "ai-blog", name: "AI Blog Application", repo: "AI-Blog-Application",
    demo: "https://ai-blog-application-eight.vercel.app/",
    alt: "Quickblog search, topic filters and article thumbnails",
    stack: ["React", "Node.js", "MongoDB", "Gemini"],
    summary: "An editorial dashboard that brings AI-assisted drafting, publishing and comment moderation together.",
    problem: "Writing the first draft is only part of publishing a post. Editors also need to manage images, decide when to publish and review reader comments.",
    contribution: "I connected Gemini to the editor so an admin can generate a draft from a title. I built the publishing controls, integrated ImageKit for thumbnails and added a comment approval queue.",
    result: "Editors can review a generated draft before it goes live and manage comments from the same dashboard. Readers can search published posts and filter by topic.",
  },
];

export const skills = [
  ["Fundamentals", "Problem Solving, Data Structures and Algorithms (DSA), Core CS, System Design"],
  ["Frontend", "React, TypeScript, JavaScript, Redux, Tailwind CSS"],
  ["Backend", "Node.js, Express, Python, Flask, REST APIs"],
  ["Data & AI", "MongoDB, SQL, Gemini, LangChain, retrieval-augmented generation"],
  ["Tools", "Git, Docker, Postman, Figma"],
];

export const role = "Full Stack Developer Intern";
export const certifications = [
  ["Claude Certified Developer – Foundations", "Anthropic", "2026", "https://www.credly.com/badges/707573b5-854d-45ad-9340-2a879c75f5dc/public_url"],
  ["Generative AI, LLM & RAG", "GeeksforGeeks", "2026", "https://www.geeksforgeeks.org/certificate/ca5da18b093c886aa39884bc2d4b470c"],
  ["Figma UI/UX Design", "Udemy", "2026", "https://udemy-certificate.s3.amazonaws.com/pdf/UC-1112899e-bd6a-4fb1-89ff-1e47d4b3e672.pdf"],
  ["MERN Stack Development", "NxtWave", "2025"],
  ["Artificial Intelligence Fundamentals", "IBM SkillsBuild", "2025", "https://www.credly.com/badges/aabe1fcf-9531-47d0-8aa0-0ae6f4706812/public_url"],
];
