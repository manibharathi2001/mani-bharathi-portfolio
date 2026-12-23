# Mani Bharathi V · Software Developer

[Visit the portfolio](https://mani-bharathi-portfolio-six.vercel.app) · [LinkedIn](https://www.linkedin.com/in/manibharathi20/) · [Behance](https://www.behance.net/manibharathi37)

I build full-stack applications and AI tools. This portfolio lets visitors try a small part of each project, read about my engineering decisions, and explore my experience with an interactive 3D portrait.

[![Portfolio homepage with an interactive portrait and three project shortcuts](docs/images/portfolio.jpg)](https://mani-bharathi-portfolio-six.vercel.app)

## Explore the work

| Case study | Interactive example | Source |
| --- | --- | --- |
| [AppForge AI](https://mani-bharathi-portfolio-six.vercel.app/projects/appforge) | Edit a landing page headline, change its theme and inspect the HTML. | [GitHub](https://github.com/manibharathi2001/AppForge-AI) |
| [EduReach](https://mani-bharathi-portfolio-six.vercel.app/projects/edureach) | Pick an admissions question and explore the sample course catalog. | [GitHub](https://github.com/manibharathi2001/EduReach-Agentic-Chatbot) |
| [AI Blog Application](https://mani-bharathi-portfolio-six.vercel.app/projects/ai-blog) | Moderate a sample comment and see the reader’s view change. | [GitHub](https://github.com/manibharathi2001/AI-Blog-Application) |

Choose **Ask Mani** for a short, preset Q&A about my internship, projects and career goals. The examples run in the browser without accounts, API keys or changes to live project data.

| Ask Mani | AppForge AI example |
| --- | --- |
| ![Questions about projects, work and experience](docs/images/ask-mani.jpg) | ![Interactive headline editor with a live preview](docs/images/project-example.jpg) |

## Design and implementation

- **Next.js App Router and TypeScript** generate the homepage, case studies, social metadata, robots file and sitemap.
- **React Three Fiber and Three.js** animate a custom Blender portrait. Drag to turn it, or scroll to see it respond to the current section. The Meshopt-compressed GLB is about 323 KB.
- **Tailwind CSS and CSS** handle responsive layouts. A static WebP portrait keeps the site usable with reduced motion, data saving or unavailable WebGL.
- **Native dialogs** support keyboard interaction and Escape to close. Visitors can pause the avatar at any time.

## Run locally

Use Node.js 22 and npm. The lockfile pins the dependency versions.

```sh
git clone https://github.com/manibharathi2001/mani-bharathi-portfolio.git
cd mani-bharathi-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production check, stop the development server and run the following commands.

```sh
npm run typecheck
npm run build
npm start
```

## Maintain the site

| Path | Contents |
| --- | --- |
| `src/content/profile.ts` | Project stories, skills, certifications and contact links |
| `src/app/page.tsx` | Homepage, introduction, experience and achievements |
| `src/components/Studio.tsx` | Scroll cues, portrait controls and fallback behavior |
| `src/components/Portrait.tsx` | Model loading, lighting and animation |
| `src/components/Explore.tsx` | Q&A and interactive examples |
| `public/` | Published résumé, project images, optimized portrait and sharing card |

## Deployment

Vercel builds the site with `npm run build`. The [production site](https://mani-bharathi-portfolio-six.vercel.app) tracks `main` through the GitHub integration. Use a feature branch for a preview before merging changes.

The metadata helper uses the Vercel production domain by default. Set `SITE_URL` to an absolute HTTPS URL when using a custom domain. After changing domains, check the [sitemap](https://mani-bharathi-portfolio-six.vercel.app/sitemap.xml) and [sharing image](https://mani-bharathi-portfolio-six.vercel.app/social.png).

The avatar, résumé and personal details belong to Mani Bharathi V. Replace them with your own assets before publishing a fork.
