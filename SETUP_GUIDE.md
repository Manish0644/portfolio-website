# 🚀 Quick Setup Guide

Follow these steps to get your portfolio running locally and deploy it to GitHub:

## 📦 Step 1: Install Dependencies

```bash
cd portfolio-website
npm install
```

## 🎮 Step 2: Run Development Server

```bash
npm run dev
```

Visit: `http://localhost:5173`

## 🔄 Step 3: Update Your Information

### Update GitHub/LinkedIn/LeetCode URLs:
- Open `src/components/Contact.tsx`
- Replace placeholder URLs with your actual profile links
- Open `src/components/Projects.tsx`
- Add your real project GitHub links

### Add Your Projects:
- Edit `src/components/Projects.tsx`
- Update the `projectsData` array with your actual projects

### Update Skills:
- Edit `src/components/Skills.tsx`
- Modify `skillsData` array as needed

## 📸 Step 4: Add Your Profile Photo

Your photo is already in `public/profile.jpg`. If you want to change it:
- Replace `public/profile.jpg` with your new photo
- Keep the name as `profile.jpg` OR
- Update the image path in `src/components/Hero.tsx`

## 🌐 Step 5: Deploy to GitHub

### Initialize Git:
```bash
git init
git add .
git commit -m "Initial commit: Portfolio website"
```

### Create GitHub Repository:
1. Go to GitHub.com
2. Click "New Repository"
3. Name it: `portfolio-website` (or your choice)
4. DON'T initialize with README (we already have one)
5. Create repository

### Push to GitHub:
```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username!

## 🚀 Step 6: Deploy to Vercel (Free Hosting)

### Option A: Via Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your `portfolio-website` repository
5. Click "Deploy"
6. Done! Your site is live! 🎉

### Option B: Via Vercel CLI
```bash
npm install -g vercel
vercel login
vercel
```

## 🎨 Customization Tips

### Change Colors:
Edit `src/styles/index.css`:
```css
:root {
  --electric: #00ff88;  /* Change this */
  --blue: #4cc9f0;      /* And this */
  --accent: #ff6b35;    /* And this */
}
```

### Add More Sections:
1. Create new component in `src/components/`
2. Import and add it in `src/App.tsx`

## 🐛 Troubleshooting

### Issue: Port 5173 already in use
```bash
# Kill the process or use different port
npm run dev -- --port 3000
```

### Issue: Module not found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: Build fails
```bash
# Check TypeScript errors
npm run build
```

## 📞 Need Help?

Email: diwakarwork2023@gmail.com

---

**Pro Tips:**
- Test on mobile before deploying
- Update your resume PDF link
- Add Google Analytics (optional)
- Set up custom domain on Vercel (optional)

Good luck with your portfolio! 🚀
