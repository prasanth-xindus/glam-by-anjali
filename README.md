# Glam By Anjali Gokul — Website

A beautiful bridal makeup artist website with a built-in Admin Panel for full content management.

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run locally
```bash
npm run dev
```
Open http://localhost:5173

### 3. Build for production
```bash
npm run build
```

### 4. Preview production build
```bash
npm run preview
```

---

## Deploying to Vercel

1. Push this folder to a GitHub repository
2. Go to https://vercel.com → "Add New Project"
3. Import the GitHub repo
4. Vercel auto-detects Vite — no config needed
5. Click **Deploy** ✓

---

## Using the Admin Panel

Click the **✦ Admin** button in the top-right corner of the site to open the admin panel.

| Tab | What you can edit |
|---|---|
| Brand | Name, tagline, bio, contact info, colors |
| Hero | Headline, sub-headline, CTA button |
| Services | Add/edit/delete service cards |
| Gallery | Add/edit/delete portfolio items + image URLs |
| Testimonials | Add/edit/delete client reviews |
| FAQ | Add/edit/delete Q&A pairs |
| Navigation | Edit nav links |
| Layout | Reorder and show/hide sections |

All changes are saved to **localStorage** and persist across page refreshes.
