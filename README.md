# Genoid Tech — Official Website & Platform

> **Learn. Build. Automate. Grow.**

A modern, premium, fully responsive web application for **Genoid Tech**, an innovative technology and learning brand focused on Artificial Intelligence, AI Automation, Python Development, Full-Stack Web Development, and real-world technology projects.

---

## 🚀 Live Overview & Core Features

### 1. Brand Identity & Design System
- **Color Palette**: Dark Navy (`#060911`, `#0A0E1A`, `#0D1322`) with Electric Blue (`#0066FF`, `#38BDF8`) and subtle Emerald accents (`#10B981`).
- **Typography**: Inter & Manrope with JetBrains Mono for code blocks.
- **Micro-Interactions**: Ambient glowing radial gradients, cyber grid backdrops, smooth transitions, and responsive modals.
- **Official Brand Mark**: Consistent text-based Genoid Tech wordmark and geometric monogram.

### 2. Pages & Routing
| Route | Page | Purpose |
|---|---|---|
| `/` | **Homepage** | Hero with interactive terminal, What We Do (6 pillars), Featured Programs, Projects & Innovation, Why Genoid Tech, Community, and Final CTA |
| `/about` | **About** | Mission, vision, core disciplines, practical learning philosophy, and community initiatives |
| `/programs` | **Programs Listing** | Searchable & filterable by Topic, Level, Delivery Mode, and Pricing (Free / Paid) |
| `/programs/:slug` | **Program Detail** | In-depth curriculum modules, prerequisites, schedule, pricing, FAQs, and instant enrollment modal |
| `/projects` | **Projects Portfolio** | Showcase of AI tools, automation scrapers, and web apps with working GitHub and Live demo links |
| `/resources` | **Resources & Blog** | Technical articles and tutorials with search, category filtering, reading time, and tags |
| `/resources/:slug` | **Article Detail** | Full tutorial reader with formatted code blocks, social sharing, and related reads |
| `/verify` | **Certificate Verification** | Authenticate credentials against official database records (`GT-AI-2024-001`, `GT-PY-2024-102`, etc.) |
| `/contact` | **Contact** | Validated inquiry form with direct database transmission and official social links |
| `/admin/login` | **Admin Portal Login** | Secure authentication via master passcode or Supabase Auth |
| `/admin` | **Admin Dashboard** | Comprehensive management for Programs, Projects, Articles, Certificates, Registrations, and Inquiries |

---

## 🛠️ Tech Stack

- **Frontend**: React 18/19, TypeScript, Vite
- **Styling**: Tailwind CSS with custom glassmorphism, glows, and animations
- **Routing**: React Router DOM (v7)
- **Icons**: Lucide Icons & Custom SVG Social Icons (YouTube, Instagram, LinkedIn, GitHub, WhatsApp)
- **Database & Auth Ready**: Configurable Supabase client with PostgreSQL Row Level Security (RLS) policies and resilient local persistence fallback

---

## 🔑 Administrator Access

To access the Admin Management Portal:
1. Navigate to [`/admin/login`](http://localhost:5173/admin/login) or click the Admin link in the footer.
2. Enter the administrator passcode:
   - **Default Passcode**: `genoid2026`
   - *(Configurable via `VITE_ADMIN_PASSCODE` in `.env`)*

From the Admin Dashboard, administrators can:
- **Add / Edit / Publish / Archive Programs**
- **Issue New Digitally Verifiable Certificates**
- **Feature Portfolio Projects** with GitHub and demo URLs
- **Publish & Manage Tech Blog Posts**
- **Review Student Cohort Applications**
- **Read & Manage Inbound Contact Messages**

---

## 🌐 Official Social Links
- **YouTube**: [https://youtube.com/@genoidtech](https://youtube.com/@genoidtech)
- **Instagram**: [https://www.instagram.com/genoidtechofficial](https://www.instagram.com/genoidtechofficial)
- **LinkedIn**: [https://www.linkedin.com/in/genoid-tech-775846412](https://www.linkedin.com/in/genoid-tech-775846412)
- **WhatsApp Channel**: [https://whatsapp.com/channel/0029VbD4KwKEVccF0GVd2B0J](https://whatsapp.com/channel/0029VbD4KwKEVccF0GVd2B0J)

---

## 📦 Supabase Setup (Optional Remote Backend)

The application works completely out of the box with zero external dependencies using local persistence. To connect to your Supabase project:

1. Create a project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase dashboard and execute the SQL script in [`supabase-schema.sql`](./supabase-schema.sql).
3. Copy `.env.example` to `.env`:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   VITE_ADMIN_PASSCODE=genoid2026
   ```
4. Restart the dev server. The app will automatically connect to your remote Supabase instance.

---

## 💻 Development Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run TypeScript checks and production bundle
npm run build

# Preview production build locally
npm run preview
```
