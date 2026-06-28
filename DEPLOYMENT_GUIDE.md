# Complete Portfolio Setup & Deployment Guide

## ✅ Quick Start (5 minutes)

### 1. Clone/Download the Project
```bash
# Navigate to your project directory
cd jay-portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Customize Your Info
Edit these files to add your details:
- **app/page.tsx** - Update contact email and social links
- **app/components/Navigation.tsx** - Update nav links if needed
- **public/** - Add your profile image (optional)

---

## 🌐 Free Hosting Options

### Option 1: **Vercel** (Recommended - Easiest)

Vercel is the creator of Next.js and has the best support for Next.js apps.

#### Steps:

1. **Create a GitHub Account** (if you don't have one)
   - Go to [github.com](https://github.com)
   - Sign up (free)

2. **Push Code to GitHub**
   ```bash
   # Initialize git
   git init
   
   # Add all files
   git add .
   
   # Commit
   git commit -m "Initial portfolio setup"
   
   # Create new repo on github.com, then:
   git remote add origin https://github.com/YOUR_USERNAME/jay-portfolio.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Sign Up" → Choose "Continue with GitHub"
   - Authorize Vercel
   - Click "New Project" → Select `jay-portfolio` repo
   - Click "Deploy"
   - Wait 1-2 minutes → Your site is live! 🎉

4. **Get Your Domain**
   - Vercel automatically gives you a free domain: `your-project.vercel.app`
   - Your portfolio is now live!

#### Add Custom Domain (Free Subdomains)

If you want a custom domain like `jayyadav.vercel.app`:
- On Vercel project settings → Domains
- Add custom domain (free `*.vercel.app` subdomain available)

---

### Option 2: **Netlify** (Also Great)

1. **Push to GitHub** (same as Option 1, steps 2)

2. **Connect on Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Sign up" → Choose "GitHub"
   - Authorize Netlify
   - Click "New site from Git" → Select `jay-portfolio`
   - Confirm build settings:
     - **Build command:** `npm run build`
     - **Publish directory:** `.next`
   - Click "Deploy"

3. **Your Site is Live**
   - Netlify gives you a free domain like `your-site-12345.netlify.app`
   - Custom `.netlify.app` subdomains are free!

---

### Option 3: **GitHub Pages** (Free but Limited)

Good if you want to keep everything on GitHub.

1. Push your code to GitHub (same as Option 1, step 2)

2. Edit `next.config.js`:
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: 'export',
     reactStrictMode: true,
   }
   module.exports = nextConfig
   ```

3. Update `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy
   on:
     push:
       branches:
         - main
   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: '18'
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v2
           with:
             path: out
         - uses: actions/deploy-pages@v2
   ```

4. Go to GitHub Repo → Settings → Pages
   - Source: Deploy from a branch
   - Branch: main, /github-pages folder
   - Your site will be live at: `https://your-username.github.io/jay-portfolio`

---

## 🎯 Get a Free Custom Domain

### Option A: Free Subdomain (Recommended)
- **Vercel**: `yourname.vercel.app` (free)
- **Netlify**: `yourname.netlify.app` (free)
- Both are professional looking and free forever!

### Option B: Free Domain (Limited Options)
1. **Freenom** - Free .tk, .ml, .ga domains
   - Go to [freenom.com](https://freenom.com)
   - Search for domain → Register (free, 12 months)
   - Point to Vercel/Netlify via DNS settings

2. **Cloudflare** + Free Domain Registration
   - Go to [cloudflare.com](https://cloudflare.com)
   - Cloudflare sometimes offers free domain with certain plans

### Option C: Cheap Domain (Recommended)
- NameCheap: ₹99-200/year for .com domains
- GoDaddy: ₹149-300/year
- Link to Vercel/Netlify (2-5 minutes setup)

---

## 📝 Connect Custom Domain to Vercel/Netlify

### Example: Connect `jayyadav.in` to Vercel

1. **Buy domain** on NameCheap/GoDaddy

2. **On Vercel Dashboard**:
   - Select your project
   - Settings → Domains
   - Add your domain (e.g., `jayyadav.in`)
   - Copy the DNS records shown

3. **On NameCheap/GoDaddy**:
   - Go to DNS Settings
   - Delete existing records
   - Add Vercel's DNS records
   - Wait 24 hours (usually 5-10 minutes)
   - Your domain is now live!

---

## 🎨 Customization Guide

### Update Your Personal Info

**File: `app/page.tsx`**
```tsx
// Find these sections and update:

// Hero section
<p>Based in Mumbai... → Change to your location

// Contact section
<a href="mailto:your.email@example.com"> → Add your real email

// Social links
<a href="https://linkedin.com/in/yourprofile"> → Add your LinkedIn
<a href="https://github.com/yourprofile"> → Add your GitHub
```

### Update Contact Info Box
```tsx
<div className="bg-white dark:bg-slate-800 p-8">
  <p className="text-gray-700 dark:text-gray-300 space-y-2">
    <div>
      <strong>Email:</strong> your.email@example.com
    </div>
    <div>
      <strong>Location:</strong> Mumbai, India  // Change this
    </div>
    <div>
      <strong>Notice Period:</strong> 60 days  // Update if needed
    </div>
  </p>
</div>
```

### Change Color Scheme (Teal/Green)

Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      // Change from: teal/green
      // To: purple/blue, cyan/pink, etc.
      teal: { /* custom colors */ },
    },
  },
}
```

---

## 📄 Adding New Pages/Guides

### Create New Guide Page

1. Create new folder: `app/guides/my-guide/`

2. Create file: `app/guides/my-guide/page.tsx`

3. Copy template from `app/guides/playwright-setup/page.tsx`

4. Update content

5. Commit and push
   ```bash
   git add .
   git commit -m "Add new guide: my-guide"
   git push
   ```

6. Your site auto-deploys! ✨

---

## 🚀 Full Deployment Checklist

- [ ] Update email and social links
- [ ] Update location and notice period
- [ ] Create GitHub account
- [ ] Push code to GitHub
- [ ] Sign up on Vercel/Netlify
- [ ] Connect GitHub repo
- [ ] Deploy
- [ ] Test site on phone
- [ ] Share with recruiters!

---

## 📊 Environment

Built with:
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide Icons** - Icons

All files are client-side (no backend needed).

---

## 🆘 Troubleshooting

### "Build failed" on Vercel/Netlify
- Ensure `package.json` is in root directory
- Check that `npm install` works locally
- Try deleting `node_modules` and `.next` folders, then `npm install` again

### Custom domain not pointing to site
- DNS changes take 24 hours max (usually 5-30 minutes)
- Verify DNS records in your domain registrar
- Use [DNS Checker](https://dnschecker.org) to verify

### Styles not loading
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Check Console for errors (F12)

### Local development issues
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Run with fresh cache
npm run dev
```

---

## ✨ Next Steps

1. **Deploy** your portfolio
2. **Update** contact info
3. **Add** your guides/content
4. **Share** with LinkedIn/recruiters
5. **Monitor** analytics with Vercel/Netlify dashboard

---

## 📞 Need Help?

- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- Netlify Docs: [docs.netlify.com](https://docs.netlify.com)
- Next.js Docs: [nextjs.org/docs](https://nextjs.org/docs)

Good luck with your portfolio and job search! 🎉
