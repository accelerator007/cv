# Ali Al-Ajmi · Cinematic V3

Bilingual, single-page Next.js portfolio exported to Cloudflare Workers static assets. Use Node 22 and npm. Run `npm ci`, then `npm run dev`. Check types with `npm run lint`. Build with `npm run build` and inspect `out/`, or use `npm run preview` for a local Wrangler preview. No runtime keys or database are required.

## Content edits

- Update contact links, projects, skills, roles, awards and the research grant in `data/content.ts`. English comes first, Arabic second. The first project is Khos. Keep the research grant and Upgrade funding separate. Update the introductory copy, education and workshops in `components/Portfolio.tsx`. Review both languages after every edit.
- Use `components/Journey.tsx` for the five Khos chapters, trap parts, demo data and COR sensors. Keep concept and sample-data disclosures. Add confirmed publication or interview links only when available.
- Edit `components/Gallery.tsx` for project links, illustrations and the command palette. Preserve shared hash IDs. Keep gallery artwork in project order. The static project JPGs are illustrative. Rebuild to generate responsive media, the original palm grove and the share image via `scripts/assets.mjs`.
- Replace `public/Ali-Al-Ajmi-CV.pdf` with an approved public copy. Update final-year status in both languages and the PDF after graduation.
- The three bilingual descriptions in `components/Repositories.tsx` define the GitHub shortlist. The public metadata cache expires in one hour. Increment the cache key when changing the shortlist.
- Search metadata and structured data are in `app/layout.tsx`. The Arabic page title and description are in the portfolio component.

## Motion and assets

The four Blender models are included as gzipped GLB files under `public/models/`. Regeneration is optional. Install bpy 4.3.0 and numpy below 2 in a separate Python 3.11 environment. From the repository root run `python scripts/models.py`. Keep mesh prefixes used by `components/sculpture.ts`. Refresh matching WebP fallbacks after changing geometry. The browser loads Three.js dynamically, decodes models near the viewport and moves one canvas between visible scenes. When rendering is unavailable, the static WebP images remain. Reduced motion disables pinning and WebGL.

GSAP scroll ranges and SVG interpolation are in `components/Motion.tsx` and `components/Journey.tsx`. Keep the desktop query in sync with `app/globals.css`. Test both directions of scrolling, reduced motion, touch, Tab and Escape, language switches, Ctrl or Cmd K, the CV, project links, 404 and all five trap transitions. Verify the measurements are illustrations.

## Release and recovery

Review the preview built from `redesign/cinematic-v3` before merging to main. After approval verify the Cloudflare build, domain, direct links, GLB downloads, 404 and PDF. The pre-V3 revision is `86074410249077ab22df4f2573c4f5a4c37b14c6`. For recovery, redeploy that known-good revision or revert the release merge in a new pull request. Avoid rewriting shared history.
