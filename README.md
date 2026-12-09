# Brenda Bartolon — Portfolio Site

Static personal portfolio for a new media artist. Built with Vite + React + Tailwind CSS.

**Live site:** https://brenda-portfolio-pi.vercel.app/

## Project Structure
```
src/
  components/
    layout/     Navbar.jsx, Footer.jsx, Section.jsx
    sections/   Hero.jsx, Models.jsx, Rigs.jsx, Animations.jsx, Storyboards.jsx, Skills.jsx
    ui/         LazyEmbed.jsx, VideoEmbed.jsx, ProjectCard.jsx, StoryboardLightbox.jsx
  data/
    projects.js — ALL content (project titles, descriptions, embed IDs, skills)
  hooks/
    useIntersectionObserver.js
  styles/
    globals.css — Tailwind @import + @theme tokens + base styles
  App.jsx
  main.jsx
public/
  assets/       about-photo.jpg, project-pics/, storyboards/
index.html      — meta tags, Open Graph, Google Fonts (Inter)
README.md
```


## Development

```bash
npm install
npm run dev        # start dev server at http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build locally
```


| Media type        |                                                    |
|-------------------|----------------------------------------------------|
| 3D models         | Upload to Sketchfab, copy the model ID             |
| Videos            | Upload to YouTube (unlisted), copy the video ID    |

## Tech Stack

- [Vite](https://vite.dev) — build tool
- [React 19](https://react.dev) — UI framework
- [Tailwind CSS v4](https://tailwindcss.com) — utility-first styling
- [yet-another-react-lightbox](https://yet-another-react-lightbox.com) — storyboard lightbox
