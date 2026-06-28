# Jaykumar Yadav - QA Automation Engineer Portfolio

A modern, responsive portfolio website for Jaykumar Yadav showcasing SDET skills, projects, and test automation expertise.

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ 
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
jay-portfolio/
├── app/
│   ├── components/
│   │   ├── Navigation.tsx      # Main navigation bar
│   │   └── Footer.tsx           # Footer component
│   ├── guides/
│   │   ├── page.tsx             # Guides index page
│   │   └── playwright-setup/    # Sample guide
│   ├── page.tsx                 # Main portfolio page
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── public/                      # Static assets
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── next.config.js
└── DEPLOYMENT_GUIDE.md          # Full deployment instructions
```

---

## 🎨 Features

✅ **Responsive Design** - Works on all devices
✅ **Dark Mode** - Built-in dark/light theme
✅ **Fast Performance** - Optimized Next.js build
✅ **SEO Friendly** - Proper meta tags and structure
✅ **Easy Customization** - Simple component structure
✅ **Guides Section** - Extensible content pages
✅ **Smooth Animations** - CSS transitions and animations
✅ **Accessibility** - WCAG compliant

---

## 🎯 Sections

### Home Page (`app/page.tsx`)
- Hero section with CTA buttons
- About section
- Skills grid (6 categories)
- Featured projects (2 projects highlighted)
- Work experience
- Contact section

### Guides (`app/guides/`)
- Guides index with search/filtering
- Individual guide pages
- Sample Playwright Setup guide included

### Components
- **Navigation.tsx** - Sticky navigation with mobile menu
- **Footer.tsx** - Footer with copyright

---

## ✏️ Customization

### 1. Update Personal Info

**File: `app/page.tsx`**
```tsx
// Update in Contact section:
<a href="mailto:your.email@example.com">
<a href="https://linkedin.com/in/YOUR_PROFILE">
<a href="https://github.com/YOUR_PROFILE">
<div><strong>Email:</strong> your.email@example.com</div>
```

### 2. Change Color Scheme

**File: `tailwind.config.js`**
```javascript
theme: {
  extend: {
    colors: {
      // Customize teal colors here
      teal: {
        600: '#0d9488',  // Change primary color
        // ... other shades
      },
    },
  },
}
```

### 3. Update Skills

**File: `app/page.tsx` - Skills Section**
```tsx
{[
  { cat: 'Your Category', items: ['Skill 1', 'Skill 2'] },
  // Add/modify categories
]}
```

### 4. Modify Projects

**File: `app/page.tsx` - Projects Section**
```tsx
<div className="...">
  <h3>Your Project Title</h3>
  <p>Your project description</p>
  {/* Update project details */}
</div>
```

### 5. Update Experience

**File: `app/page.tsx` - Experience Section**
```tsx
<h3>Your Job Title</h3>
<p>Your Company, Location</p>
{/* Update experience bullets */}
```

---

## 📝 Adding New Guides

### Step 1: Create Directory
```bash
mkdir -p app/guides/your-guide-name
```

### Step 2: Create Page
Create `app/guides/your-guide-name/page.tsx`:
```tsx
'use client'

import Navigation from '../../components/Navigation'
import Footer from '../../components/Footer'
import { ArrowLeft } from 'lucide-react'

export default function YourGuide() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow pt-32">
        {/* Your content here */}
      </main>
      <Footer />
    </div>
  )
}
```

### Step 3: Add to Index
Update `app/guides/page.tsx`:
```tsx
const guides = [
  // ... existing guides
  {
    id: 'your-guide-name',
    title: 'Your Guide Title',
    description: 'Your guide description',
    category: 'Category',
    readTime: '10 min',
    href: '/guides/your-guide-name',
  },
]
```

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" → Select your repo
4. Click "Deploy"
5. Your site is live! 🎉

**Free domain:** `your-project.vercel.app`

### Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git" → Select your repo
4. Confirm build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
5. Click "Deploy"

**Free domain:** `your-project.netlify.app`

### Custom Domain

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions on:
- Connecting custom domains
- Setting up DNS
- Using free subdomains
- Getting affordable domains

---

## 🎨 Styling

Uses **Tailwind CSS** for all styling:
- Responsive utilities
- Dark mode support via `dark:` prefix
- Custom colors in `tailwind.config.js`
- No custom CSS needed (all in classes)

### Common Tailwind Classes Used
- `bg-white dark:bg-slate-800` - Dark mode backgrounds
- `text-gray-700 dark:text-gray-300` - Text colors
- `hover:text-teal-600` - Hover states
- `rounded-lg` - Border radius
- `border border-gray-200` - Borders
- `transition` - Smooth animations

---

## 📦 Dependencies

```json
{
  "next": "^14.0.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "lucide-react": "^0.263.0",
  "tailwindcss": "^3.3.0"
}
```

All dependencies are production-grade and actively maintained.

---

## 🔍 SEO

- ✅ Meta tags in `layout.tsx`
- ✅ Semantic HTML
- ✅ Open Graph tags (ready to add)
- ✅ Sitemap (auto-generated by Next.js)
- ✅ Mobile responsive

### Add Open Graph Tags

Edit `app/layout.tsx`:
```tsx
export const metadata: Metadata = {
  // ... existing metadata
  openGraph: {
    title: 'Jaykumar Yadav - SDET & QA Automation Engineer',
    description: 'Portfolio showcasing test automation expertise',
    url: 'https://yourportfolio.com',
    siteName: 'Jaykumar Yadav Portfolio',
    type: 'website',
  },
}
```

---

## 🌙 Dark Mode

Dark mode is automatic based on system preference. Users can also toggle via browser dev tools:
1. F12 → Elements tab
2. Right-click html → Edit attribute
3. Add/remove `class="dark"`

---

## 📱 Responsive Breakpoints

- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 1024px (md)
- **Desktop:** > 1024px

All layouts tested on:
- iPhone 12 (390px)
- iPad (768px)
- Desktop (1920px+)

---

## 🔐 Privacy & Security

- No server-side code (no backend needed)
- No database
- No cookies
- No third-party tracking
- Fully static site (when deployed)
- GDPR compliant

---

## 🐛 Troubleshooting

### Development Issues
```bash
# Clear everything and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

### Build Errors
- Check Node version: `node --version` (should be 14+)
- Check npm: `npm --version`
- Try: `npm cache clean --force`

### Style Issues
- Clear browser cache
- Hard refresh: Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)
- Check for typos in Tailwind class names

---

## 📚 Resources

- **Next.js:** [nextjs.org/docs](https://nextjs.org/docs)
- **Tailwind CSS:** [tailwindcss.com](https://tailwindcss.com)
- **React:** [react.dev](https://react.dev)
- **Deployment:** See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

## 📄 License

This portfolio template is open source and free to use for your portfolio.

---

## 💡 Tips for Success

1. **Keep it updated** - Add projects as you complete them
2. **Add guides** - Share your knowledge with guides
3. **Use real links** - Connect to LinkedIn, GitHub, email
4. **Mobile test** - Always test on your phone
5. **SEO basics** - Submit sitemap to Google Search Console
6. **Analytics** - Add Vercel Analytics to track visitors

---

## 🎯 Next Steps

1. ✅ Setup locally (`npm install && npm run dev`)
2. ✅ Customize personal info
3. ✅ Test on mobile
4. ✅ Push to GitHub
5. ✅ Deploy on Vercel/Netlify
6. ✅ Set up custom domain
7. ✅ Share with recruiters! 🚀

---

## 📞 Questions?

Check the deployment guide or Next.js documentation for detailed help!

Good luck with your portfolio and job search! 🎉
