# 🏔️ Green Peru Adventures — Tour & Travel Website

A redesign of **[greenperuadventures.com](https://www.greenperuadventures.com)**, a Cusco-based tour operator
running treks to Machu Picchu and tours across Peru since 2011.

This repository holds **three complete design options** for the new website, built as one
**Next.js** app. The client opens one link, compares the three designs, and picks a direction.

![Design picker: the first page of the site, showing the three design options](docs/screenshots/picker.jpg)

---

## 📌 The project in 30 seconds

| | |
|---|---|
| **Client** | Green Peru Adventures — tour operator in Cusco, Peru |
| **Goal** | Replace the dated website with a modern, trustworthy site that makes it easy to find tours and send an enquiry |
| **What's here** | 3 design directions × 8 pages each = 24 pages, plus a design picker |
| **Content** | 100% real: tours, prices, itineraries, team, reviews and contact details come from the client's current website and Tripadvisor |
| **Built with** | Next.js 16 · React 19 · TypeScript · plain CSS |
| **Hosting** | Vercel (static pages, no database or server needed) |

---

## 🎨 The three designs

All three show the **same content**. Only the look and layout differ.

| Design A — *Clean & Modern* | Design B — *Andean Heritage* | Design C — *Bright & Friendly* |
|---|---|---|
| ![Design A home page](docs/screenshots/design-a.jpg) | ![Design B home page](docs/screenshots/design-b.jpg) | ![Design C home page](docs/screenshots/design-c.jpg) |
| White space, brand-green buttons, sticky header with a Tours mega menu. Feels like an international travel agency. | Full-screen photography, deep forest green, Andean textile pattern accents. Premium and cultural. | Light and fresh, bold brand green, rounded photo collages, tours and booking steps up front. Focused on enquiries. |
| **URL:** `/a` | **URL:** `/b` | **URL:** `/c` |

### 📱 Built for phones too

Every page adapts to desktop (1440px), tablet (768px) and phone (375px).

![The three designs on a phone screen](docs/screenshots/mobile.jpg)

---

## 🗺️ Site map

Each design has the same 8 pages, matching the client's current menu:

```mermaid
flowchart TD
    P["/ (Design picker)"] --> A["/a  Design A"]
    P --> B["/b  Design B"]
    P --> C["/c  Design C"]

    A --> PAGES
    B --> PAGES
    C --> PAGES

    subgraph PAGES["Same 8 pages in every design"]
        H["Home"]
        W["Who We Are"]
        Y["Why with Us"]
        T["Tours"]
        S["Tour detail: Salkantay Trek"]
        I["Information About Peru"]
        CO["Contact Us"]
        BL["Blog"]
        T --> S
    end
```

| Page | URL (Design A shown; swap `a` for `b` or `c`) | What's on it |
|---|---|---|
| Home | `/a` | Hero, featured treks, Machu Picchu routes, destinations, why us, reviews |
| Who We Are | `/a/who-we-are` | Founder story, team, company registration (RUC), licence documents |
| Why with Us | `/a/why-with-us` | Responsible tourism, vision, values, booking promises |
| Tours | `/a/tours` | All 18 tours in 4 groups: Machu Picchu treks, Inca Trail, Around Cusco, Beyond Cusco |
| Tour detail | `/a/tours/salkantay-trek` | Day-by-day itinerary, inclusions, prices, gallery, enquiry box |
| Information About Peru | `/a/information-about-peru` | Travel facts, climate, visas, Cusco Tourist Ticket |
| Contact Us | `/a/contact` | WhatsApp, phone, email, office, enquiry form |
| Blog | `/a/blog` | Latest travel articles |

### Example: a tour page

![Design A tour detail page for the Salkantay Trek](docs/screenshots/tour-page-a.jpg)

---

## 🧱 How the code is organised

```mermaid
flowchart LR
    subgraph app["src/app (routes)"]
        HOME["(home)/  picker"]
        RA["(a)/a/...  8 pages"]
        RB["(b)/b/...  8 pages"]
        RC["(c)/c/...  8 pages"]
    end
    subgraph designs["src/designs (look & feel)"]
        DA["a/  Header · Footer · Cta · styles.css"]
        DB["b/  Header · Footer · CtaBand · TourBody · styles.css"]
        DC["c/  Header · Footer · CtaBand · TourBody · styles.css"]
    end
    subgraph shared["Shared"]
        CMP["src/components  menus, lightbox, itinerary"]
        LIB["src/lib  contact details, active menu item"]
        IMG["public/img  client photos"]
    end
    RA --> DA
    RB --> DB
    RC --> DC
    DA & DB & DC --> shared
```

```
src/
├── app/
│   ├── (home)/              Design picker (its own layout)
│   ├── (a)/a/…              Design A: 8 page routes + layout
│   ├── (b)/b/…              Design B: 8 page routes + layout
│   └── (c)/c/…              Design C: 8 page routes + layout
├── designs/
│   ├── a/                   Header, Footer, Cta, styles.css
│   ├── b/                   Header, Footer, CtaBand, TourBody, styles.css
│   └── c/                   Header, Footer, CtaBand, TourBody, styles.css
├── components/              ScriptsA, ScriptsShared: menus, lightbox, itinerary toggle, forms
└── lib/                     site.ts (contact details), useActiveNav.ts (highlights the current menu item)
public/img/                  The client's photos (from their WordPress media library)
docs/screenshots/            Images used in this README
```

**Why each design is separate:** each design is its own *root layout* (a Next.js route group),
so the three stylesheets can never clash. Switching between designs reloads the page; moving
within one design is instant.

---

## 🚀 Getting started

You need **Node.js 20 or newer**.

```bash
npm install        # install dependencies
npm run dev        # start locally → http://localhost:3000
npm run build      # production build (exactly what Vercel runs)
npm start          # run the production build locally
npm run lint       # check code quality
```

---

## ☁️ Deploying to Vercel

```mermaid
flowchart LR
    G["GitHub repo"] -->|"Import once"| V["Vercel"]
    V -->|"npm run build"| S["Live site<br/>your-project.vercel.app"]
    G -.->|"every push to main<br/>redeploys automatically"| V
```

1. Go to [vercel.com](https://vercel.com) → **Add New → Project**.
2. **Import** this GitHub repository.
3. Vercel detects Next.js automatically. No settings or environment variables needed.
4. Click **Deploy**. Share `/` with the client so they can compare the designs, or `/a`, `/b`, `/c` directly.

After that, every push to `main` updates the live site.

---

## ✅ Status and next steps

| Done | To do once the client picks a design |
|---|---|
| 3 designs × 8 pages, all with real content | Connect the enquiry and newsletter forms (they show *"Preview only — form not connected yet"*) |
| Desktop, tablet and phone layouts | Build the remaining tour pages from the Salkantay template (other tour cards link to the live site for now) |
| Production build passes, no console errors | Bring over full blog articles (cards link to the live blog for now) |
| Ready for Vercel | Optional: pull tours and posts from the client's WordPress so they can edit content themselves |

---

## 📝 Content rules

- **Nothing is invented.** Tours, prices, itineraries, reviews, team details and contact details come from
  [greenperuadventures.com](https://www.greenperuadventures.com) and the company's Tripadvisor page.
- Reviews are genuine Tripadvisor reviews (rated *"Excellent"*, based on 94 reviews), shortened only with "…".
- **No search or filter features.** The client asked for simple browsing through clear categories.
- Brand colours are kept from the current site: green `#63AB45`, orange `#F7921E`, dark green `#1C231F`.

---

## ❓ FAQ

**Can the client edit text without a developer?**
Not yet. Content currently lives in the code. Once a design is chosen, the site can read tours and blog
posts from the client's existing WordPress (as a headless CMS), so they keep editing there.

**Why are some links going to the old website?**
Only the Salkantay Trek has a redesigned tour page so far; it's the template for all tours. Other tour
cards and blog articles point to the live site until those pages are built.

**Where did the photos come from?**
They are the client's own photos from their current website's media library.

**How was this built?**
The three designs were first made and approved as static HTML prototypes, then converted to this
Next.js app. **This repository is now the source of truth**: edit the `.tsx` and `.css` files directly.
