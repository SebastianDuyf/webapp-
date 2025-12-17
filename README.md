# Cowboy E-Bike Landing Page

A premium landing page for Cowboy electric bikes, built with React, Framer Motion, and Tailwind CSS. Features smooth animations, responsive design, and a modern aesthetic inspired by high-end e-bike brands.

## 🎯 Project Overview

**Name**: Cowboy E-Bike Landing Page  
**Technology Stack**: React 19 + Vite + Tailwind CSS + Framer Motion  
**Platform**: Cloudflare Pages (Static Site)  
**Design Style**: Premium, minimalist, urban-focused

## 🌐 URLs

- **Local Development**: https://3000-iyc1gge4hdyq8xfturvtb-2e77fc33.sandbox.novita.ai
- **Production**: (Will be `https://YOUR_USERNAME.github.io/webapp/` after GitHub Pages deployment)
- **GitHub**: (Repository to be created)

## 🚀 Quick Deploy to GitHub Pages (100% Free!)

**See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed step-by-step instructions.**

**Quick Summary:**
1. Create a new public repository on GitHub named `webapp`
2. Push your code: `git remote add origin https://github.com/YOUR_USERNAME/webapp.git && git push -u origin main`
3. Go to repository Settings → Pages → Source should show "GitHub Actions" ✅
4. Your site will be live at `https://YOUR_USERNAME.github.io/webapp/` in 2 minutes!

No API keys, credit cards, or configuration needed - it just works! 🎉

## ✨ Currently Completed Features

### 1. Hero Section
- Full-screen hero with background image overlay
- Smooth fade-in animations on page load
- Responsive typography (6xl on mobile, 9xl on desktop)
- Call-to-action button with hover effects

### 2. Navigation Bar
- Fixed position with scroll-based transparency
- Smooth transition from transparent to white background
- Mobile hamburger menu with slide-down animation
- Desktop horizontal menu with hover effects

### 3. Philosophy Section
- Two-column grid layout (7/5 split)
- Scroll-triggered fade-in animations
- Large typography with supporting body text

### 4. Model Showcase (Horizontal Scroll)
- Three bike models: Cruiser (€2.690), Classic (€2.490), Cross (€3.490)
- Horizontal scroll gallery with custom styling
- Hover effects with scale animations
- Individual model cards with pricing and CTAs

### 5. Feature Grid
- Dark-themed section with 4 feature cards
- Adaptive Power (8-column span)
- Removable Battery (4-column span)
- Cockpit Integration (6-column span)
- Theft Detection (6-column span)
- Background images with opacity transitions
- Icon badges with backdrop blur

### 6. Footer
- Four-column layout with links
- Sections: Bikes, Support, Company, Social
- Large branded typography watermark
- Copyright and legal links

## 📊 Data Architecture

### Content Configuration (CONTENT object)
All site content is managed through a single JavaScript object:

```javascript
const CONTENT = {
  nav: { logo, links, cta },
  hero: { title, subtitle, description, image, cta },
  philosophy: { heading, text },
  models: [{ id, name, tagline, price, image, color }],
  features: { title, items: [{ title, desc, icon, colSpan, bgImage }] },
  footer: { links: [{ header, items }] }
}
```

### External Dependencies
- **Unsplash Images**: High-quality product and lifestyle photography
- **Lucide Icons**: Menu, X, ArrowRight, Battery, MapPin, Smartphone, Zap
- **Framer Motion**: Animation library for smooth transitions
- **Tailwind CSS**: Utility-first CSS framework

### Storage Services
- **Static Assets**: Images served from Unsplash CDN
- **Build Output**: Vite-compiled React bundle in `dist/` folder
- **No Backend**: Pure frontend application, no database required

## 🎨 Features Not Yet Implemented

- [ ] Real product API integration
- [ ] Shopping cart functionality
- [ ] Product detail pages
- [ ] User authentication/accounts
- [ ] Blog/news section
- [ ] Store locator with maps
- [ ] Bike configurator/customization tool
- [ ] Video embeds (product demos)
- [ ] Testimonials/reviews section
- [ ] Newsletter signup integration
- [ ] Multi-language support (i18n)
- [ ] Analytics integration
- [ ] SEO meta tags optimization
- [ ] Accessibility improvements (ARIA labels)

## 🚀 Recommended Next Steps

### Immediate Improvements
1. **Add SEO Meta Tags**: Update `index.html` with proper Open Graph and Twitter Card tags
2. **Optimize Images**: Use WebP format and lazy loading for better performance
3. **Add Accessibility**: Include proper ARIA labels and keyboard navigation
4. **Implement Analytics**: Add Google Analytics or Plausible tracking
5. **Add Favicon**: Create and add custom favicon and app icons

### Feature Enhancements
1. **Product Pages**: Create individual pages for each bike model
2. **Newsletter Integration**: Add email capture with SendGrid/Mailchimp API
3. **Store Locator**: Integrate Mapbox/Google Maps for dealer locations
4. **Video Hero**: Replace static image with autoplay video loop
5. **3D Bike Viewer**: Integrate Three.js for interactive 3D bike visualization

### Technical Improvements
1. **Performance**: Implement route-based code splitting
2. **Testing**: Add Vitest unit tests and Playwright E2E tests
3. **CI/CD**: Set up GitHub Actions for automated deployment
4. **Monitoring**: Add error tracking with Sentry
5. **Forms**: Add contact form with validation

## 📖 User Guide

### Viewing the Site
1. Open the deployed URL in your browser
2. Scroll through the landing page to explore all sections
3. On mobile, tap the hamburger menu to access navigation
4. Hover over bike models to see interactive effects
5. Click "Order Now" or "Explore the ride" CTAs (currently placeholders)

### Editing Content
All content can be edited by modifying the `CONTENT` object in `src/App.jsx`:

```javascript
// Example: Change hero title
hero: {
  title: "Your New Title",
  subtitle: "Your New Subtitle"
}
```

### Customizing Styles
- **Colors**: Edit Tailwind classes or extend `tailwind.config.js`
- **Typography**: Modify font sizes in component className props
- **Animations**: Adjust Framer Motion transition objects

### Adding New Sections
1. Create a new component function below existing ones
2. Add it to the main `CowboyLanding` component return
3. Update the `CONTENT` object with section data

## 🛠️ Development

### Local Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview:sandbox

# Start with PM2 (for sandbox)
fuser -k 3000/tcp 2>/dev/null || true
npm run build
pm2 start ecosystem.config.cjs
```

### Available Scripts
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run preview:sandbox` - Preview on sandbox with proper host binding
- `npm run deploy` - Deploy to Cloudflare Pages
- `npm run deploy:prod` - Deploy to production project
- `npm run clean-port` - Kill processes on port 3000
- `npm run test` - Test local server with curl
- `npm run git:commit "message"` - Quick git commit
- `npm run git:status` - Check git status
- `npm run git:log` - View commit history

### PM2 Commands
```bash
pm2 list                     # List all services
pm2 logs webapp --nostream   # View logs
pm2 restart webapp           # Restart service
pm2 delete webapp            # Stop and remove service
```

## 🚀 Deployment

### 🎯 Recommended: GitHub Pages (100% Free!)

**✅ No API keys required | ✅ Automatic deployments | ✅ Free HTTPS**

**See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for complete step-by-step instructions.**

**Quick Steps:**
1. Create a public GitHub repository named `webapp`
2. Push code: `git remote add origin https://github.com/YOUR_USERNAME/webapp.git && git push -u origin main`
3. Enable GitHub Pages: Settings → Pages → Source: "GitHub Actions"
4. Done! Site live at `https://YOUR_USERNAME.github.io/webapp/`

The included GitHub Actions workflow (`.github/workflows/deploy.yml`) handles everything automatically!

### Alternative: Cloudflare Pages (Requires API Key)

**Step 1: Configure API Key**
Go to the Deploy tab and enter your Cloudflare API token.

**Step 2: Build and Deploy**
```bash
npm run build
npx wrangler pages deploy dist --project-name webapp
```

**Step 3: Access Your Site**
- Production: `https://webapp.pages.dev`

## 📁 Project Structure

```
webapp/
├── src/
│   ├── App.jsx              # Main component with all sections
│   ├── main.jsx             # React entry point
│   ├── index.css            # Tailwind CSS imports
│   └── assets/              # Static assets
├── dist/                    # Build output (generated)
├── public/                  # Public static files
├── node_modules/            # Dependencies
├── .git/                    # Git repository
├── .gitignore               # Git ignore rules
├── ecosystem.config.cjs     # PM2 configuration
├── tailwind.config.js       # Tailwind CSS config
├── postcss.config.js        # PostCSS config
├── vite.config.js           # Vite bundler config
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## 🎨 Design System

### Color Palette
- **Background**: `#FBFBFB` (Off-white)
- **Text**: `#000000` (Black) / `#FFFFFF` (White)
- **Accents**: Sand `#EAE8E3`, Grey `#F0F0F0`, Khaki `#D4BD9F`
- **Dark Section**: `#1D1D1D`

### Typography
- **Headings**: System UI font stack, bold weight, tight tracking
- **Body**: System UI font stack, regular weight
- **Sizes**: Responsive scale from text-lg to text-9xl

### Spacing
- **Section Padding**: py-24 to py-48 (96px to 192px)
- **Content Width**: max-w-[1800px]
- **Gap**: Standard 6-8 units (24-32px)

### Animations
- **Fade In**: opacity 0→1, translateY 40→0
- **Hover Scale**: scale 1→1.05
- **Image Zoom**: scale 1→1.05 on hover
- **Transitions**: 300-700ms easing

## 📦 Dependencies

### Core
- **react** ^19.2.0 - UI library
- **react-dom** ^19.2.0 - DOM renderer
- **framer-motion** ^12.23.26 - Animation library
- **lucide-react** ^0.561.0 - Icon library

### Development
- **vite** ^7.2.4 - Build tool
- **tailwindcss** ^3.4.19 - CSS framework
- **wrangler** ^4.55.0 - Cloudflare CLI
- **postcss** ^8.5.6 - CSS processor
- **autoprefixer** ^10.4.23 - CSS vendor prefixes

## 🔧 Configuration Files

### vite.config.js
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

### tailwind.config.js
```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
}
```

## 📄 Deployment Status

- **Platform**: Cloudflare Pages
- **Status**: ⏳ Ready to Deploy (Awaiting API Key Configuration)
- **Tech Stack**: React 19 + Vite + Tailwind CSS + Framer Motion
- **Build Command**: `npm run build`
- **Build Output**: `dist/`
- **Node Version**: 18.x
- **Last Updated**: 2025-12-17

## 🐛 Known Issues

None currently. This is a stable build ready for deployment.

## 📝 License

This project is private and proprietary. All rights reserved.

## 🤝 Contributing

This is a client project. For questions or updates, contact the development team.

---

**Built with ❤️ using React, Tailwind CSS, and Framer Motion**
