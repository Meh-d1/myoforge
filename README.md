[README.md](https://github.com/user-attachments/files/28193252/README.md)
# MyoForge 🏋️

**A premium fitness gym website with a full admin management panel — built with pure HTML, CSS, and vanilla JavaScript.**

MyoForge is a multi-page front-end project for a fictional high-end gym based in Constantine, Algeria. It features a polished public-facing website for members alongside a password-protected admin portal for gym management.

---

## 📸 Preview

| Page | Description |
|---|---|
| `index.html` | Landing page with hero, stats, facilities, and CTA |
| `classes.html` | Interactive class schedule with filtering & sorting |
| `membership.html` | Tiered pricing plans with a live registration form |
| `trainers.html` | Trainer profiles with live search |
| `contact.html` | Contact form with client-side validation |
| `admin-dashboard.html` | Full gym management dashboard |
| `admin-plans.html` | Membership plan CRUD interface |
| `admin-login.html` | Protected admin login portal |

---

## ✨ Features

### Public Site
- **Responsive design** — mobile-first layout with a hamburger menu and fluid grids
- **Classes page** — filterable by trainer, day, and difficulty; sortable table columns
- **Membership page** — three-tier pricing (Bronze / Silver / Gold) with a mini cart and full form validation
- **Trainers page** — live search by name or specialty across trainer cards
- **Contact page** — validated contact form with character counter; submissions stored to `localStorage`
- **Smooth UX** — scroll indicator, sticky header, animated transitions, and accessible markup

### Admin Panel
- **Dashboard** — live stats (total members, active subscriptions, weekly classes, unread messages)
- **Members management** — add, edit, and delete members; data persists via `localStorage`
- **Classes management** — CRUD for the class schedule
- **Plan management** — view, create, and edit membership plans (`admin-plans.html`)
- **Subscriptions view** — tabular overview of active member subscriptions
- **Messages inbox** — review contact form submissions with badge counts
- **Protected login** — simple credential gate before accessing the panel

---

## 🗂️ Project Structure

```
myoforge/
├── index.html              # Home page
├── classes.html            # Class schedule
├── membership.html         # Pricing & registration
├── trainers.html           # Trainer profiles
├── contact.html            # Contact form
│
├── admin-login.html        # Admin authentication
├── admin-dashboard.html    # Main admin panel
├── admin-plans.html        # Plan management sub-page
│
├── css/
│   ├── style.css           # Global styles, variables, components
│   ├── pages.css           # Page-specific styles (non-home pages)
│   ├── admin.css           # Admin panel styles
│   ├── responsive.css      # Breakpoints & mobile layout
│   └── js-ui.css           # Dynamic UI states (modals, badges, toasts)
│
├── js/
│   ├── admin.js            # Dashboard logic, localStorage CRUD
│   ├── classes.js          # Filtering, sorting, rendering
│   ├── membership.js       # Plan selection, mini cart, form validation
│   ├── trainers.js         # Live search
│   └── contact.js          # Contact form validation & submission
│
└── images/                 # Gym photography assets
```

---

## 🚀 Getting Started

No build tools, no dependencies, no install steps required.

**Option 1 — Open directly in a browser:**
```bash
# Clone or download the repo
git clone https://github.com/your-username/myoforge.git

# Open the home page
open myoforge/index.html
```

**Option 2 — Use a local dev server (recommended for best experience):**
```bash
# With VS Code Live Server extension — right-click index.html → "Open with Live Server"

# Or with Python
cd myoforge
python -m http.server 8080
# Then visit http://localhost:8080
```

**Option 3 — Deploy as a static site:**
Drop the folder contents into any static hosting service (GitHub Pages, Netlify, Vercel — all work out of the box).

---

## 🔐 Admin Access

Navigate to `admin-login.html` to access the admin panel.

| Field | Value |
|---|---|
| Username | `admin` |
| Password | `admin123` |

> ⚠️ **Note:** This is a front-end demo. Credentials are hardcoded in `admin-login.html` and are not secure. Replace with a real authentication backend before any production use.

---

## 💳 Membership Plans

| Plan | Price | Billing |
|---|---|---|
| 🥉 Bronze | 2,500 DZD | Monthly |
| 🥈 Silver | 6,500 DZD | Quarterly |
| 🥇 Gold | 22,000 DZD | Annually |

All plans include full gym floor access and locker facilities. Gold members get priority queue access and a dedicated personal training session.

---

## 🏫 Facilities

- 🏋️ Weight Room
- 🚴 Cardio Zone
- 🥊 Combat Sports Area
- 🧘 Yoga Studio
- 🏊 Swimming Pool
- 🛁 Recovery Center

---

## 👥 Trainers

| Name | Specialty | Experience |
|---|---|---|
| Youcef Hamidi | Strength & Powerlifting | 12 years |
| Amira Khelil | HIIT & Cardio | Listed on trainers page |
| Riad Benmansour | Boxing & MMA | Listed on trainers page |
| Lina Cherif | Yoga & Pilates | Listed on trainers page |

---

## 📅 Sample Class Schedule

| Class | Trainer | Day | Time | Difficulty |
|---|---|---|---|---|
| Power Lifting | Youcef Hamidi | Mon | 07:00 | Advanced |
| Morning Yoga | Lina Cherif | Mon | 09:00 | Beginner |
| HIIT Blast | Amira Khelil | Tue | 18:00 | Intermediate |
| Boxing Fundamentals | Riad Benmansour | Tue | 19:00 | Beginner |
| MMA Conditioning | Riad Benmansour | Thu | 20:00 | Advanced |
| CrossFit Open | Amira Khelil | Sun | 16:00 | Advanced |

14 classes total — viewable and filterable on the Classes page.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (semantic elements: `<article>`, `<section>`, `<aside>`, `<figure>`) |
| Styling | CSS3 (custom properties, Grid, Flexbox, media queries) |
| Scripting | Vanilla JavaScript (ES5-compatible, no frameworks) |
| Fonts | Google Fonts — Bebas Neue + Inter |
| Storage | `localStorage` / `sessionStorage` (admin data & session state) |
| Hosting | Any static host (GitHub Pages, Netlify, Vercel) |

No npm. No build step. No dependencies.

---

## 📱 Responsive Breakpoints

| Breakpoint | Target |
|---|---|
| `< 768px` | Mobile — stacked layout, hamburger nav |
| `768px – 1024px` | Tablet — adjusted grid columns |
| `> 1024px` | Desktop — full multi-column layout |

---

## 🗺️ Roadmap / Potential Improvements

- [ ] Connect to a real backend (Node.js / Django / Firebase) to replace `localStorage`
- [ ] Implement proper JWT-based admin authentication
- [ ] Add a booking/reservation flow for classes
- [ ] Send actual contact form emails via a service like EmailJS or Resend
- [ ] Add dark/light mode toggle
- [ ] Internationalization (Arabic / French) for the Algerian market
- [ ] Progressive Web App (PWA) support for offline access

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you'd like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with 💪 for MyoForge — <em>Forge Your Strength</em> · Constantine, Algeria
</p>
