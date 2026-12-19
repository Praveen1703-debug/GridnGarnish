# Grid & Garnish

Cinematic dessert café website. React + Vite, Tailwind CSS v4, Motion for React, Lucide icons. Frontend only.

## Run
```bash
npm install
npm run dev      # development
npm run build    # production build in /dist
npm run preview
```

## Replace placeholders before launch
All content lives in `src/data/`:

| File | What to fill in |
|---|---|
| `business.js` | address, phone, WhatsApp number, hours, Instagram, Swiggy and Zomato URLs, brand story copy. Anything left as `null` shows a labelled "to be added" state, never a fake link. |
| `menu.js` | The real menu. Items are sample content; `price` is `null` until verified. Set `src: '/images/x.webp'` to use a real photo. |
| `gallery.js` | Gallery photos and offers. Set each `src` to a real photograph. |

Put photos in `public/images/` (WebP or AVIF recommended). When `src` is set, the temporary illustration is replaced automatically and images lazy-load.

Also update: the domain in `index.html` (canonical, Open Graph, JSON-LD), `public/sitemap.xml` and `public/robots.txt`. Add address, phone and hours to the JSON-LD once verified, and add an `og:image`.

## Structure
`src/components` (one file per section) · `src/data` · `src/hooks` · `src/styles`
