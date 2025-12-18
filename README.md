# Zolana Website

A modern, professional crypto-focused marketing website built with Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** components
- **Framer Motion** for animations
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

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

## Project Structure

```
zolana-website/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── product/           # Product page
│   ├── pricing/           # Pricing page
│   ├── docs/              # Documentation page
│   ├── security/          # Security page
│   ├── about/             # About page
│   ├── blog/              # Blog pages
│   └── contact/           # Contact page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── sections/         # Page sections
│   ├── navbar.tsx        # Navigation bar
│   └── footer.tsx        # Footer
├── lib/                  # Utility functions
└── public/               # Static assets
```

## Customization Guide

### Colors

Edit `app/globals.css` to change the color scheme. The CSS variables in `:root` and `.dark` control the theme colors.

### Content

- **Homepage sections**: Edit files in `components/sections/`
- **Navigation**: Update `components/navbar.tsx`
- **Footer**: Update `components/footer.tsx`
- **Metadata**: Edit `app/layout.tsx`

### Pages

Each page is in `app/[page-name]/page.tsx`. Edit these files to customize page content.

## Building for Production

```bash
npm run build
npm start
```

## Deployment

This site can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Any Node.js hosting**

## Features

- ✅ Responsive design (mobile-first)
- ✅ Dark mode (default)
- ✅ SEO optimized
- ✅ Accessible (WCAG compliant)
- ✅ Fast performance
- ✅ Modern animations
- ✅ Type-safe with TypeScript

## License

Private - All rights reserved

