# Customization Guide

Quick reference for customizing the Zolana website.

## Colors & Theme

**File:** `app/globals.css`

Edit the CSS variables:
- `--primary`: Main brand color
- `--background`: Page background
- `--foreground`: Text color
- `--muted`: Muted text/backgrounds

## Branding

**Brand Name:**
- Edit `components/navbar.tsx` (line with "Zolana")
- Edit `components/footer.tsx` (line with "Zolana")
- Edit `app/layout.tsx` (metadata title)

**Tagline:**
- Edit `components/sections/hero.tsx` (main tagline)
- Edit `components/footer.tsx` (footer description)

## Navigation

**File:** `components/navbar.tsx`

Update the `navLinks` array to add/remove/modify navigation items.

## Homepage Sections

Each section is in `components/sections/`:
- `hero.tsx` - Hero section
- `how-it-works.tsx` - How it works steps
- `features.tsx` - Feature grid
- `use-cases.tsx` - Use cases tabs
- `social-proof.tsx` - Testimonials
- `security-strip.tsx` - Security badges
- `pricing-preview.tsx` - Pricing cards
- `faq.tsx` - FAQ accordion
- `final-cta.tsx` - Final call-to-action

## Pricing

**File:** `components/sections/pricing-preview.tsx` and `app/pricing/page.tsx`

Edit the `pricingTiers` array to update pricing plans.

## FAQ

**File:** `components/sections/faq.tsx`

Edit the `faqs` array to update questions and answers.

## Testimonials

**File:** `components/sections/social-proof.tsx`

Edit the `testimonials` array to update testimonials.

## Contact Form

**File:** `app/contact/page.tsx`

The form currently logs to console. Connect to your backend/email service.

## SEO

**File:** `app/layout.tsx`

Update the `metadata` object for SEO settings.

## Social Links

**File:** `components/footer.tsx`

Update the `socialLinks` array with your social media URLs.

