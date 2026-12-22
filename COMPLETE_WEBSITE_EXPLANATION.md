# Sathveek Nalla portfolio: how the site works

Next.js 16 (App Router), React 19, TypeScript, Three.js, Framer Motion, next-themes.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## The idea

One set of about 3,800 3D blocks lives behind the whole site. It frames a portrait photo on the home page, then rebuilds itself as candlesticks, a campus, a drone, a network and so on. Following a link shakes the blocks loose and the next page reassembles them.

- `src/components/blocks/formations.ts`: every shape, as plain block lists. Add a shape here.
- `src/components/blocks/BlockField.tsx`: the single WebGL canvas, mounted in `layout.tsx`.
- Any element with `data-form="candles"` becomes a window onto the canvas. `data-side` places the shape (`left`, `right`, `center`, `hero`, `low-left`). `data-form="text:HELLO"` spells a word.
- The canvas stops drawing when no window is on screen. It respects "reduce motion", and the menu has a pause button. Without WebGL the hero shows a flat portrait.

## Where to edit

| To change | Edit |
| --- | --- |
| Projects | `src/lib/projects.ts` |
| Services | `src/lib/services.ts` |
| Experience, skills, certifications, headline numbers | `src/lib/resume.ts` (keep in step with `public/resume.pdf`) |
| Blog posts | `src/lib/blog.ts` |
| News | `src/lib/news.ts` |
| Resources | `src/lib/resources.ts` |
| Navigation and social links | `src/lib/site.ts` |
| Colours, type, spacing | tokens at the top of `src/app/globals.css` |
| Page building blocks (bands, rows, steps, FAQ, closing) | `src/components/kit.tsx` |

Project card art in `public/images/forms` is a still of each 3D shape. `public/images/portrait-cutout.webp` is the hero photo with its background removed; replace it to change the portrait.

## Environment

Forms email through SMTP (`SMTP_*`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) or `RESEND_API_KEY`. Set `NEXT_PUBLIC_SITE_URL` when you use a custom domain, so the sitemap and share links are right.
