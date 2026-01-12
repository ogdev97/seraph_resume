# 🚀 Web3 Resume Portfolio Template

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-10.16-ff0055?style=for-the-badge&logo=framer)

**A stunning, modern portfolio template with Web3 aesthetics and green color scheme**

[Live Demo](#) • [Documentation](#customization) • [Report Bug](#) • [Request Feature](#)

</div>

---

## 📸 Template Preview

```
┌─────────────────────────────────────────────────────────────┐
│                    🟢 Navigation Bar                         │
│              [NR]  Home  About  Experience  Skills...         │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│                    ╔═══════════════════╗                    │
│                    ║    HERO SECTION    ║                    │
│                    ║                     ║                    │
│                    ║   Ang Norman        ║                    │
│                    ║   Building 0 to 1   ║                    │
│                    ║                     ║                    │
│                    ║  [Full Stack]      ║                    │
│                    ║  [Product Owner]   ║                    │
│                    ║  [QA Engineer]    ║                    │
│                    ║                     ║                    │
│                    ║ [Download Resume] [Get In Touch]        ║
│                    ╚═══════════════════╝                    │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                    ╔═══════════════════╗                    │
│                    ║   ABOUT SECTION    ║                    │
│                    ║                     ║                    │
│                    ║  Product-First     ║                    │
│                    ║  0-1 Ownership     ║                    │
│                    ║  Cross-Functional  ║                    │
│                    ║  Quality Assurance ║                    │
│                    ║                     ║                    │
│                    ║  [3+ Products] [6+ Years]              ║
│                    ╚═══════════════════╝                    │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                    ╔═══════════════════╗                    │
│                    ║  EXPERIENCE        ║                    │
│                    ║                     ║                    │
│                    ║  📍 Remote         ║                    │
│                    ║  📅 2025 - Present ║                    │
│                    ║                     ║                    │
│                    ║  ▹ Product Owner & Founding Engineer    ║
│                    ║  ▹ CookApp & GoalGuru                   ║
│                    ╚═══════════════════╝                    │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                    ╔═══════════════════╗                    │
│                    ║    SKILLS         ║                    │
│                    ║                     ║                    │
│                    ║  Frontend          ║                    │
│                    ║  Backend           ║                    │
│                    ║  Product & QA      ║                    │
│                    ║  Tools & Others   ║                    │
│                    ╚═══════════════════╝                    │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                    ╔═══════════════════╗                    │
│                    ║    PROJECTS       ║                    │
│                    ║                     ║                    │
│                    ║  [Project Cards]  ║                    │
│                    ╚═══════════════════╝                    │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                    ╔═══════════════════╗                    │
│                    ║    CONTACT        ║                    │
│                    ║                     ║                    │
│                    ║  [Contact Form]   ║                    │
│                    ║  [Social Links]   ║                    │
│                    ╚═══════════════════╝                    │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Design Features

### Color Palette (Green Theme)
```
🟢 Primary Green:    #10B981
🟢 Light Green:      #34D399
🟢 Dark Green:       #059669
🟢 Darker Green:     #047857
⚫ Dark Background:   #0F172A
⚫ Darker Background: #020617
```

### Visual Elements
- ✨ **Glassmorphism** - Frosted glass effects on cards
- 🌈 **Gradient Animations** - Smooth color transitions
- 💫 **Floating Particles** - Animated background elements
- 🎯 **Interactive Hover Effects** - Engaging user interactions
- 📱 **Mobile-First Design** - Responsive on all devices

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd resume-norman

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your portfolio!

## 📁 Project Structure

```
resume-norman/
│
├── 📂 app/
│   ├── globals.css          # Global styles & animations
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page component
│
├── 📂 components/
│   ├── Navigation.tsx       # 🧭 Sticky navigation bar
│   ├── Hero.tsx             # 🎯 Hero section with animations
│   ├── About.tsx            # 👤 About section with stats
│   ├── Experience.tsx       # 💼 Work experience timeline
│   ├── Skills.tsx           # 🛠️ Skills & technologies
│   ├── Projects.tsx         # 🚀 Featured projects
│   ├── Contact.tsx          # 📧 Contact form & social links
│   └── Footer.tsx          # 📄 Footer component
│
├── 📂 public/
│   └── resume2026.pdf       # 📄 Your resume PDF
│
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies
```

## ⚙️ Customization Guide

### 1. Personal Information

| File | What to Update |
|------|----------------|
| `components/Hero.tsx` | Name, tagline, role cards |
| `components/About.tsx` | Bio, values, stats |
| `components/Experience.tsx` | Work history, companies |
| `components/Skills.tsx` | Your skills & technologies |
| `components/Projects.tsx` | Your projects |
| `components/Contact.tsx` | Email, social links |
| `app/layout.tsx` | SEO metadata |

### 2. Resume PDF

Place your resume PDF in the `public/` folder and name it `resume2026.pdf` (or update the filename in `Hero.tsx`).

### 3. Color Customization

Edit `tailwind.config.ts` to change colors:

```typescript
colors: {
  'web3-green': '#10B981',        // Primary green
  'web3-green-light': '#34D399',  // Light green
  'web3-green-dark': '#059669',   // Dark green
  'web3-green-darker': '#047857', // Darker green
}
```

### 4. Sections

Each section is a separate component in `components/`. Modify them individually:

- **Hero**: Animated background, role cards, CTA buttons
- **About**: Value cards, statistics
- **Experience**: Timeline of work history
- **Skills**: Categorized skill badges
- **Projects**: Project cards with links
- **Contact**: Contact form and social links

## 🎯 Key Features

| Feature | Description |
|---------|-------------|
| 🎨 **Modern Design** | Web3-inspired with green color scheme |
| 📱 **Responsive** | Mobile-first, works on all devices |
| ⚡ **Fast** | Optimized with Next.js 14 |
| 🎭 **Animated** | Smooth Framer Motion animations |
| 🔍 **SEO Ready** | Optimized metadata |
| ♿ **Accessible** | Semantic HTML and ARIA labels |
| 🌐 **Type Safe** | Full TypeScript support |

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

Or use Vercel CLI:

```bash
npm i -g vercel
vercel
```

### Build for Production

```bash
npm run build
npm start
```

## 📝 License

MIT License - feel free to use this template for your portfolio!

---

<div align="center">

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

⭐ Star this repo if you find it helpful!

</div>
