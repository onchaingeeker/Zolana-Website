# 🔧 Netlify 404 Error - Fix Instructions

## Problem
You got a 404 error after deploying to Netlify. This is because Netlify needs to know how to build Next.js.

## ✅ Solution - Re-deploy with Build Settings

### Option 1: Update Existing Deployment (Easiest)

1. **Go to your Netlify dashboard:** https://app.netlify.com
2. **Click on your site** (the one that shows 404)
3. **Go to Site settings** (gear icon)
4. **Click "Build & deploy"** in left sidebar
5. **Under "Build settings":**
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
6. **Click "Save"**
7. **Go back to "Deploys" tab**
8. **Click "Trigger deploy" → "Deploy site"**
9. **Wait 2-3 minutes**
10. **Your site should work!**

### Option 2: Delete and Re-deploy (If Option 1 doesn't work)

1. **Delete the current deployment** in Netlify
2. **I've added `netlify.toml` file** - this tells Netlify how to build
3. **Re-deploy the folder** to Netlify
4. **It should work now!**

---

## What I Fixed

I added:
- ✅ `netlify.toml` - Build configuration file
- ✅ Updated `package.json` scripts

These files tell Netlify:
- How to build Next.js
- Where to find the built files
- Which Node version to use

---

## Quick Fix Steps

1. **Go to Netlify dashboard**
2. **Click your site**
3. **Settings → Build & deploy**
4. **Set Build command:** `npm run build`
5. **Set Publish directory:** `.next`
6. **Save and redeploy**

**That's it!** Your site should work after redeploy.

