# 🚀 Annu Dewasi — Creative Portfolio

A premium, fully responsive developer portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Supabase**. Designed to showcase projects, skills, achievements, and provide a real-time contact experience with a modern cinematic UI.

**👨‍💻 Author:** Annu Dewasi

---

## ✨ Features

- 🎨 Premium modern UI with smooth animations
- 📱 Fully responsive across desktop, tablet & mobile
- 🌙 Dark aesthetic with immersive visual design
- 🚀 Interactive project showcase
- 👨‍💻 About, Skills & Experience sections
- 📬 Contact form connected to Supabase
- 🔐 Secure backend using Row Level Security (RLS)
- ⚡ Fast performance with Next.js App Router
- 🔍 SEO optimized architecture
- 🧩 Clean, scalable TypeScript codebase

---

## 🛠️ Tech Stack

| TechnologyPurpose |                      |
| ----------------- | -------------------- |
| Next.js 15        | Frontend Framework   |
| TypeScript        | Type Safety          |
| Tailwind CSS      | Styling              |
| Supabase          | Backend & Database   |
| PostgreSQL        | Contact Form Storage |
| React             | UI Components        |
| Vercel / Render   | Deployment           |

---

## 📁 Project Structure

```text
src/
 ├── app/
 ├── components/
 ├── data/
 ├── hooks/
 ├── lib/
 │    └── supabase.ts
 ├── providers/
 └── styles/

```

---

## 📬 Contact System

The contact form stores submissions directly inside **Supabase PostgreSQL**.

**Database Fields**

- Name
- Email
- Subject
- Message
- Created At

Every successful submission is securely stored and can be viewed from the Supabase dashboard.

---

## ⚙️ Environment Variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_key

```

Never commit your `.env.local` file.

---

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/annudewasi07/Annu-Dewasi-Portfolio.git

```

### Navigate into the project

```bash
cd Annu-Dewasi-Portfolio

```

### Install dependencies

```bash
npm install

```

### Start the development server

```bash
npm run dev

```

Open [**http://localhost:3000**](http://localhost:3000)

---

## 🌟 Portfolio Sections

- Hero Landing Page
- About Me
- Skills
- Featured Projects
- Experience
- Contact
- Social Links

---


## 🔒 Backend Architecture

```text
Portfolio UI
      │
      ▼
Contact Form
      │
      ▼
Supabase Client
      │
      ▼
PostgreSQL Database

```

The application uses **Supabase RLS** to securely accept public contact submissions while protecting database integrity.

---

## 📈 Performance Goals

- Responsive Design ✅
- Accessibility Friendly ✅
- SEO Optimized ✅
- Fast Navigation ✅
- Type Safe Code ✅

---

## 🤝 Connect With Me

- **GitHub:** https://github.com/annudewasi07

---

## 📄 License

This project is created for personal portfolio and educational purposes.

---

### ⭐ If you like this portfolio, consider starring the repository!

Built with ❤️ by **Annu Dewasi**