# Web3 Resume Portfolio

A modern, innovative Next.js portfolio template with Web3 design aesthetics, built for full stack developers, product owners, and QA engineers.

## Features

- 🎨 **Innovative Web3 Design** - Modern gradient effects, glassmorphism, and Web3-themed color palette
- 📱 **Mobile-First** - Fully responsive design that looks great on all devices
- ⚡ **Performance Optimized** - Built with Next.js 14 and optimized for speed
- 🎭 **Smooth Animations** - Framer Motion animations for engaging user experience
- 🎯 **Product-Focused Sections** - Tailored for developers, product owners, and QA engineers
- 🌐 **SEO Ready** - Optimized metadata and semantic HTML

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Update Personal Information

1. **Hero Section** (`components/Hero.tsx`): Update name and tagline
2. **About Section** (`components/About.tsx`): Modify your bio and values
3. **Experience** (`components/Experience.tsx`): Add your work experience
4. **Skills** (`components/Skills.tsx`): Update your skills and technologies
5. **Projects** (`components/Projects.tsx`): Showcase your projects
6. **Contact** (`components/Contact.tsx`): Update social links and contact info
7. **Metadata** (`app/layout.tsx`): Update SEO metadata

### Color Scheme

Customize colors in `tailwind.config.ts`:
- `web3-purple`: #8B5CF6
- `web3-blue`: #3B82F6
- `web3-cyan`: #06B6D4
- `web3-dark`: #0F172A

### Deploy

The easiest way to deploy is using [Vercel](https://vercel.com):

```bash
npm run build
```

Or push to GitHub and connect to Vercel for automatic deployments.

## Project Structure

```
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/
│   ├── Navigation.tsx   # Navigation bar
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section
│   ├── Experience.tsx   # Work experience
│   ├── Skills.tsx       # Skills showcase
│   ├── Projects.tsx     # Projects portfolio
│   ├── Contact.tsx      # Contact form
│   └── Footer.tsx       # Footer
└── public/              # Static assets
```

## License

MIT License - feel free to use this template for your portfolio!

