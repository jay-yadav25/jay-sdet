# ⚡ QUICK START GUIDE - 5 Minutes

Follow these steps to get your portfolio live in 5 minutes!

---

## Step 1: Local Setup (2 minutes)

```bash
# Go to project directory
cd jay-portfolio

# Install dependencies
npm install

# Start local development
npm run dev
```

✅ Your site is now running at http://localhost:3000

---

## Step 2: Update Your Info (2 minutes)

### Open `app/page.tsx` and update:

1. **Email** (Search: `your.email@example.com`)
   ```tsx
   <a href="mailto:YOUR_REAL_EMAIL@gmail.com">
   ```

2. **LinkedIn URL** (Search: `linkedin.com/in/yourprofile`)
   ```tsx
   <a href="https://linkedin.com/in/YOUR_PROFILE" target="_blank">
   ```

3. **GitHub URL** (Search: `github.com/yourprofile`)
   ```tsx
   <a href="https://github.com/YOUR_PROFILE" target="_blank">
   ```

4. **Contact Box** (Search: `Email:` and `Location:`)
   ```tsx
   <strong>Email:</strong> YOUR_EMAIL@gmail.com
   <strong>Location:</strong> Mumbai, India
   ```

✅ Save the file → Check http://localhost:3000 (auto-refreshes)

---

## Step 3: Deploy on Vercel (1 minute)

### Option A: Easiest (CLI)
```bash
npm install -g vercel
vercel
```
Follow the prompts → Your site is deployed! 🎉

### Option B: GitHub + Vercel Dashboard
1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Portfolio setup"
   git remote add origin https://github.com/YOUR_USERNAME/jay-portfolio.git
   git branch -M main
   git push -u origin main
   ```

2. **Go to https://vercel.com**
   - Click "Sign Up" → "Continue with GitHub"
   - Click "New Project" → Select `jay-portfolio`
   - Click "Deploy"
   - Wait 1-2 minutes ⏳

✅ Your portfolio is LIVE! 🚀

**Your URL:** `your-project.vercel.app` (free)

---

## 🎉 You're Done!

Your portfolio is now live with:
- ✅ Your contact info
- ✅ Your experience
- ✅ Your projects
- ✅ Your skills
- ✅ Dark mode support
- ✅ Mobile responsive
- ✅ Custom guides section

---

## 📱 Test It

1. Visit: `your-project.vercel.app`
2. Open on mobile (test responsiveness)
3. Click dark mode toggle (bottom right)
4. Share with recruiters! 📤

---

## 🎯 Next: Add More Content

### Add a Playwright Guide
```bash
mkdir -p app/guides/my-guide-name
```
Copy `app/guides/playwright-setup/page.tsx` to `app/guides/my-guide-name/page.tsx`

Update:
```tsx
<h2 className="...">Your Guide Title</h2>
<p>Your content here...</p>
```

Then update `app/guides/page.tsx` to list it.

Push to GitHub → Auto-deploys! 🔄

---

## 🔗 Optional: Custom Domain

Want `jayyadav.in` or similar?

### Free Option
- Vercel gives you free subdomain: `jayyadav.vercel.app` ✓

### Paid Option ($99-300/year)
1. Buy domain on [NameCheap](https://namecheap.com) (₹99+)
2. On Vercel → Settings → Domains → Add custom domain
3. Copy Vercel's DNS records
4. On NameCheap → DNS Settings → Paste records
5. Wait 24 hours (usually 5 min)
6. Visit your domain! 🎊

---

## 🆘 Issues?

### "Port 3000 already in use"
```bash
npm run dev -- -p 3001
```

### "Command not found: npm"
- Install Node.js from [nodejs.org](https://nodejs.org)

### "Build failed on Vercel"
- Check browser console for errors: F12
- Try: `npm install` locally again
- Push changes to GitHub

### "Dark mode not working"
- Hard refresh: Ctrl+Shift+Delete
- Check browser supports CSS `prefers-color-scheme`

---

## 📞 Support

- **Vercel Docs:** https://vercel.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind:** https://tailwindcss.com

---

## ✨ Pro Tips

1. **Share on LinkedIn**
   - "Just launched my portfolio! [link]"
   - Recruiters love seeing live portfolios

2. **Update regularly**
   - Add new projects as you complete them
   - Add guides to show expertise

3. **Monitor analytics**
   - Vercel dashboard shows visitors
   - See which pages get views

4. **Optimize speed**
   - Run Lighthouse audit: F12 → Lighthouse
   - Vercel shows Core Web Vitals

5. **SEO**
   - Add portfolio to Google Search Console
   - Add sitemap to Google
   - Use relevant keywords in descriptions

---

## 🚀 Deployment Commands Quick Reference

```bash
# Local development
npm run dev

# Build for production
npm run build

# Run production build locally
npm start

# Deploy with Vercel CLI
vercel

# Deploy specific branch
vercel --prod
```

---

## 📋 Deployment Checklist

- [ ] Updated email address
- [ ] Updated LinkedIn URL
- [ ] Updated GitHub URL
- [ ] Updated location
- [ ] Tested locally on mobile
- [ ] Pushed to GitHub
- [ ] Deployed on Vercel
- [ ] Verified site is live
- [ ] Shared with recruiters

---

## 🎓 Learning Resources

While your portfolio runs, learn more:
- [Next.js 14](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React 18](https://react.dev)

---

**Congrats! Your portfolio is live! 🎉**

Now:
1. Share the link with recruiters
2. Update your LinkedIn with the portfolio URL
3. Continue adding content (guides, projects)
4. Keep coding and updating! 🚀
