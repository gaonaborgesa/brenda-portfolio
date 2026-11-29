# Brenda Bartolon — Portfolio Site

Static personal portfolio for a new media artist. Built with Vite + React + Tailwind CSS.

## Development

```bash
npm install
npm run dev        # start dev server at http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build locally
```



## Updating Content

All content (project titles, descriptions, embed IDs, skills) is in one file:

```
src/data/projects.js
```

See inline comments in that file for field explanations. After editing, run `npm run build` to verify, then push to deploy.

## Adding Media

| Media type        | Where to put it                                    |
|-------------------|----------------------------------------------------|
| About photo       | `public/assets/about-photo.jpg`                    |
| Storyboard panels | `public/assets/storyboards/{project-id}/panel-N.jpg` |
| Thumbnails        | `public/assets/thumbnails/{id}.jpg`                |
| 3D models         | Upload to Sketchfab, copy the model ID             |
| Videos            | Upload to YouTube (unlisted), copy the video ID    |

## Tech Stack

- [Vite](https://vite.dev) — build tool
- [React 19](https://react.dev) — UI framework
- [Tailwind CSS v4](https://tailwindcss.com) — utility-first styling
- [yet-another-react-lightbox](https://yet-another-react-lightbox.com) — storyboard lightbox
