# Abuzzz Resume Builder

A modern, ATS-optimized SaaS resume builder built for students and developers.
Live preview, instant PDF export, custom sections, and dark SaaS UI.

---

## Tech Stack

| Layer        | Technology                        |
|--------------|-----------------------------------|
| Framework    | React 18 + Vite                   |
| Styling      | Tailwind CSS v3                   |
| State        | React hooks + localStorage        |
| PDF Export   | html2canvas + jsPDF               |
| Fonts        | DM Sans, Playfair Display, DM Mono|

---

## Getting Started

### 1. Install dependencies

```bash
npm install
npm install html2canvas jspdf
```

### 2. Start development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### 3. Build for production

```bash
npm run build
npm run preview   # local production preview
```

---

## Folder Structure

```
src/
├── components/
│   ├── editor/
│   │   ├── AccordionItem.jsx          Collapsible section wrapper
│   │   ├── PersonalSection.jsx        Personal details form
│   │   ├── EducationSection.jsx       Education entries
│   │   ├── SkillsSection.jsx          Category-based skill tags
│   │   ├── ProjectsSection.jsx        Projects with clickable links
│   │   ├── InternshipSection.jsx      Work experience entries
│   │   ├── CertificationsSection.jsx  Certifications with links
│   │   ├── CodingProfilesSection.jsx  Platform profiles
│   │   └── CustomSectionsPanel.jsx    Dynamic custom sections
│   │
│   ├── preview/
│   │   └── ResumePreview.jsx          ATS resume sheet (all sections)
│   │
│   ├── ui/
│   │   ├── Badge.jsx                  Status/label pill
│   │   ├── FormField.jsx              Labelled input / textarea
│   │   ├── FormGrid.jsx               2-col form grid
│   │   ├── ItemCard.jsx               Collapsible entry card
│   │   ├── AddButton.jsx              Dashed add action button
│   │   ├── SectionTabs.jsx            Quick-jump tab bar
│   │   ├── Toast.jsx                  Notification system
│   │   └── ConfirmDialog.jsx          Destructive action modal
│   │
│   └── layout/
│       ├── Navbar.jsx                 Fixed responsive nav
│       └── DashboardLayout.jsx        Split-screen editor/preview
│
├── pages/
│   ├── Landing.jsx                    Hero + Features + CTA
│   ├── Builder.jsx                    Full resume builder page
│   └── Templates.jsx                  Template gallery
│
├── data/
│   └── defaultResumeData.js           Generic John Doe sample data
│
├── hooks/
│   ├── useResumeStore.js              Central state + localStorage
│   └── useConfirm.js                  Reusable confirm dialog hook
│
├── utils/
│   └── exportPDF.js                   html2canvas + jsPDF export
│
├── App.jsx                            Root + ToastProvider + router
├── main.jsx                           React entry point
└── index.css                          Tailwind + global styles
```

---

## Features

- **Live Preview** — resume updates instantly as you type
- **ATS Layout** — clean serif typography, zero decoration
- **4 Templates** — Minimal ATS, Developer, Corporate, Modern Clean
- **Clickable Links** — project titles, certs, profiles are hyperlinks in PDF
- **Custom Sections** — Achievements, Hackathons, Publications, and more
- **Auto-Save** — localStorage persistence, debounced 600ms
- **PDF Export** — html2canvas + jsPDF, multi-page support
- **Toast Notifications** — success / error / info / warning
- **Confirm Dialog** — guards all destructive actions
- **Watermark** — `Built using Abuzzz Resume Builder`

---

## Resume Templates

| Template     | Accent      | Best For                     |
|--------------|-------------|------------------------------|
| Minimal ATS  | Black       | Any industry, max ATS safety |
| Developer    | Blue        | Startups, product companies  |
| Corporate    | Dark brown  | Finance, consulting, MNCs    |
| Modern Clean | Emerald     | Product, design, creative    |

---

## Deployment — Vercel (recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

Or connect your GitHub repo directly at [vercel.com](https://vercel.com).

### Environment

No environment variables needed. The app is entirely client-side.

---

## Future Roadmap

- [ ] Supabase Auth (login, multi-resume support)
- [ ] Drag-and-drop section reordering (`@dnd-kit`)
- [ ] AI resume optimizer (Claude API)
- [ ] ATS score checker
- [ ] DOCX export
- [ ] Public resume share links
- [ ] Premium templates
- [ ] Portfolio builder

---

## Watermark Policy

All exported PDFs include a subtle watermark:

> Built using Abuzzz Resume Builder · abuzzzresume.vercel.app

This is intentional brand marketing and does not affect ATS readability.
Premium plans (future) will offer watermark removal.

---

## License

MIT — free to use, modify, and deploy.