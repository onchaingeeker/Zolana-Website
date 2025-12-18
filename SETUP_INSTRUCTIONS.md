# Setup Instructions

## Quick Start

1. **Install Dependencies**
   ```bash
   cd zolana-website
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to: http://localhost:3000

## To Create Shareable Preview

### Option 1: Vercel (Recommended - Easiest)

1. Go to: https://vercel.com/new
2. Sign up/login (free)
3. Import your Git repository OR drag & drop the `zolana-website` folder
4. Vercel auto-detects Next.js and deploys
5. Get instant shareable link (e.g., `https://zolana-website.vercel.app`)

### Option 2: Netlify

1. Go to: https://app.netlify.com/drop
2. Drag & drop the `zolana-website` folder
3. Get instant link

### Option 3: Build Locally & Share

1. Build the site:
   ```bash
   npm run build
   npm start
   ```
2. Take screenshots or screen recordings
3. Share with your team

## Production Build

```bash
npm run build
npm start
```

The site will be available at http://localhost:3000

## Customization

See `CUSTOMIZATION_GUIDE.md` for detailed customization instructions.

## Notes

- All content uses your Zolana branding and tagline
- Dark mode is default (can be changed in `app/globals.css`)
- All pages are responsive and mobile-friendly
- SEO metadata is configured
- Contact form needs backend integration

