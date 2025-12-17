# 🚀 GitHub Pages Deployment Guide

This guide will help you deploy your Cowboy E-Bike landing page to GitHub Pages **completely free** - no API keys required!

## 📋 Prerequisites

- A GitHub account (free tier is fine)
- Git installed on your local machine (or use GitHub Desktop)

## 🎯 Quick Start (3 Steps)

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `webapp` (or choose your own name)
3. Description: "Cowboy E-Bike Landing Page"
4. **Keep it Public** (required for free GitHub Pages)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### Step 2: Push Your Code to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Download your code from the sandbox first
# Then navigate to the project folder on your local machine
cd /path/to/webapp

# Add GitHub as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/webapp.git

# Push your code
git branch -M main
git push -u origin main
```

**Alternative: If you get authentication errors, use a Personal Access Token:**

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name like "webapp-deploy"
4. Select scopes: `repo` (all sub-options)
5. Click "Generate token" and copy it
6. When pushing, use this format:
   ```bash
   git remote add origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/webapp.git
   git push -u origin main
   ```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", you should see:
   - ✅ "GitHub Actions" (this is correct - our workflow is already set up!)
5. **That's it!** GitHub Actions will automatically build and deploy

## ⏱️ Deployment Status

After pushing to GitHub, the deployment happens automatically:

1. Go to your repository
2. Click the "Actions" tab
3. You'll see a workflow running: "Deploy to GitHub Pages"
4. Wait 1-2 minutes for it to complete
5. Once done (green checkmark), your site is live! 🎉

## 🌐 Your Live URL

After deployment completes, your site will be available at:

```
https://YOUR_USERNAME.github.io/webapp/
```

For example, if your username is `johndoe`:
```
https://johndoe.github.io/webapp/
```

## 🔧 Important Configuration Notes

### Base URL Configuration

The Vite config is set up to automatically handle GitHub Pages URLs:

```javascript
// vite.config.js
base: process.env.GITHUB_PAGES ? '/webapp/' : '/',
```

This means:
- **Development**: Works at `http://localhost:3000/` (root)
- **GitHub Pages**: Works at `https://username.github.io/webapp/` (with /webapp/ prefix)

### If You Renamed Your Repository

If you used a different repository name (e.g., `cowboy-bikes`), update `vite.config.js`:

```javascript
base: process.env.GITHUB_PAGES ? '/cowboy-bikes/' : '/',
```

And rebuild:
```bash
npm run build:github
```

## 🎨 Custom Domain (Optional)

Want to use your own domain like `cowboybikes.com`? 

1. Go to repository Settings → Pages
2. Under "Custom domain", enter your domain
3. Follow GitHub's instructions to configure DNS
4. Update `vite.config.js`:
   ```javascript
   base: '/', // Root path for custom domain
   ```

## 🔄 Updating Your Site

Every time you push to the `main` branch, GitHub Actions will automatically rebuild and deploy:

```bash
# Make your changes
# ... edit files ...

# Commit and push
git add .
git commit -m "Update hero section"
git push origin main

# Wait 1-2 minutes - your site is updated!
```

## 📊 GitHub Actions Workflow

The deployment workflow (`.github/workflows/deploy.yml`) does this automatically:

1. ✅ Checks out your code
2. ✅ Sets up Node.js 20
3. ✅ Installs dependencies (`npm ci`)
4. ✅ Builds your site (`npm run build`)
5. ✅ Deploys to GitHub Pages

You don't need to do anything - it just works!

## 🐛 Troubleshooting

### Issue: "404 Page Not Found"

**Solution**: Check your base URL in `vite.config.js`. It should match your repository name:
```javascript
base: process.env.GITHUB_PAGES ? '/YOUR-REPO-NAME/' : '/',
```

### Issue: "Workflow Permission Denied"

**Solution**: Go to repository Settings → Actions → General → Workflow permissions → Select "Read and write permissions" → Save

### Issue: "Build Failed in Actions"

**Solution**: 
1. Go to Actions tab and click the failed workflow
2. Check the error logs
3. Common fixes:
   - Ensure all dependencies are in `package.json`
   - Ensure `package-lock.json` is committed
   - Check for typos in imports

### Issue: "Changes Not Showing Up"

**Solution**:
1. Hard refresh your browser (Ctrl+F5 or Cmd+Shift+R)
2. Wait a few minutes for GitHub's CDN to update
3. Clear browser cache

### Issue: "CSS Not Loading"

**Solution**: Make sure your base URL is correctly configured. If your repo name is `webapp`, the base should be `/webapp/`.

## 📱 Testing Before Deploying

Want to test the GitHub Pages build locally first?

```bash
# Build with GitHub Pages configuration
npm run build:github

# Preview the build
npm run preview

# Open http://localhost:4173/webapp/ in your browser
```

## 🎯 Alternative: Download and Deploy Manually

If you prefer not to use GitHub Actions:

1. Download the code from sandbox
2. Run locally: `npm install && npm run build:github`
3. Upload the `dist/` folder to any static hosting:
   - Netlify Drop (drag & drop)
   - Vercel
   - Surge.sh
   - Firebase Hosting

## 💡 Pro Tips

1. **Keep Repository Public**: Free GitHub Pages only works with public repos (or GitHub Pro for private)

2. **Branch Protection**: Consider protecting your `main` branch to prevent accidental force pushes

3. **Status Badge**: Add a deployment badge to your README:
   ```markdown
   ![Deploy Status](https://github.com/YOUR_USERNAME/webapp/actions/workflows/deploy.yml/badge.svg)
   ```

4. **Automatic Deployments**: Every push to `main` triggers deployment - use branches for development:
   ```bash
   git checkout -b feature/new-section
   # Make changes, test locally
   git checkout main
   git merge feature/new-section
   git push origin main  # This triggers deployment
   ```

## 🎉 You're All Set!

Your landing page is now deployed with:
- ✅ Free hosting on GitHub Pages
- ✅ Automatic deployments on every push
- ✅ HTTPS enabled by default
- ✅ Global CDN for fast loading
- ✅ No API keys or credit card required

**Need help?** Check the Actions tab for deployment logs or open an issue in your repository.

---

**Happy deploying! 🚀**
