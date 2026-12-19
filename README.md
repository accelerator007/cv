# Ali Al-Ajmi · alialajmi.uk

Bilingual Next.js portfolio exported to static files for Cloudflare Workers. Use Node 22. Run `npm ci`, then `npm run dev` for local development. Run `npm run lint` for TypeScript checks and `npm run build` to generate `out/`. Run `npm run preview` to test the Cloudflare configuration locally. Deployment uses the existing Wrangler configuration and is separate from review.

## Updating content
- Edit `data/content.ts` for contact links, projects, technical skills, roles, awards and the grant amount. English comes first, Arabic second. Keep Khos first. The fourth item in each award row is the English organizer. Leave an unknown year or organizer empty.
- Supply a JPG named public/project-KEY.jpg for each project. Add its key to scripts/assets.mjs. Build scripts generate responsive WebP variants and the social card in public/media/. The current project illustrations are illustrative. Replace them with approved photos when available.
- Replace public/Ali-Al-Ajmi-CV.pdf with the reviewed public CV only. Omit private reference details. Update study status in both languages and the PDF after graduation.
- Edit components/Repositories.tsx for GitHub picks and exclusions. Data is cached locally for one hour. Public requests use no keys. Website copy and the two hero texts are in components/Portfolio.tsx. Metadata is in app/layout.tsx.
- For release, test both languages, anchor links, Escape and focus in dialogs, mobile navigation, CV download, copy email, repository fallback, and reduced motion. Check the generated sitemap, share image and PDF on the preview host before merging.


## Motion
The WebGL 2 hero is rendered by components/sculpture.ts. Its static preview public/orbit.webp also supplies the share image. The lower hero control toggles motion and saves the setting locally. Reduced-motion mode starts with the static preview. CSS handles highlights and the pulse trace, and GSAP coordinates scroll effects in components/Motion.tsx.
