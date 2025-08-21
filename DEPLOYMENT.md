# Resume Website Deployment Guide

## 🚀 Deploy to Vercel

This guide will help you deploy the modern resume website to Vercel.

### Prerequisites

- Node.js 18+ installed
- Git installed
- Vercel account (free at [vercel.com](https://vercel.com))
- GitHub account (recommended)

### Method 1: Vercel CLI (Recommended)

#### 1. Install Vercel CLI
```bash
npm i -g vercel
```

#### 2. Login to Vercel
```bash
vercel login
```

#### 3. Deploy the project
```bash
vercel
```

Follow the prompts:
- Set up and deploy "~/my-project"
- Link to an existing project? → **No**
- What's your project's name? → **resume-website** (or your preferred name)
- In which directory is your code located? → **./**
- Want to modify the settings? → **No**

#### 4. Deploy to production
```bash
vercel --prod
```

### Method 2: GitHub Integration (Best for Continuous Deployment)

#### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Modern resume website"
git branch -M main
git remote add origin https://github.com/your-username/resume-website.git
git push -u origin main
```

#### 2. Deploy via Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure the project:
   - Framework Preset: **Next.js**
   - Root Directory: **./**
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`
5. Click "Deploy"

### Method 3: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/resume-website)

### Environment Variables (Optional)

If you need to add environment variables:

1. Go to your Vercel project dashboard
2. Click on "Settings" → "Environment Variables"
3. Add any required variables (e.g., analytics keys, API keys)

### Custom Domain (Optional)

#### 1. Add Custom Domain
1. Go to your Vercel project dashboard
2. Click on "Settings" → "Domains"
3. Add your domain (e.g., `yourname.com`)

#### 2. Configure DNS
If using a custom domain, update your DNS settings:

```
Type    Name    Value
A       @       76.76.21.21
AAAA    @       2606:4700:4700::1111
CNAME   www     cname.vercel-dns.com
```

### Post-Deployment Checklist

- [ ] Website loads correctly at the deployed URL
- [ ] All navigation links work properly
- [ ] Dark mode toggle functions correctly
- [ ] Profile photo displays properly
- [ ] Download CV button works (if PDF is added)
- [ ] Mobile responsiveness is maintained
- [ ] Social media links are correct
- [ ] Page speed is acceptable (use Google PageSpeed Insights)

### Troubleshooting

#### Build Errors
If you encounter build errors:

1. Check the build logs in Vercel dashboard
2. Ensure all dependencies are installed:
   ```bash
   npm install
   ```
3. Test locally:
   ```bash
   npm run build
   npm run dev
   ```

#### Image Issues
If profile photo doesn't display:
1. Ensure `profile.jpg` is in the `public/` directory
2. Check file permissions
3. Verify the image path in the code

#### Styling Issues
If styles don't load correctly:
1. Ensure Tailwind CSS is properly configured
2. Check that all required components are imported
3. Verify the CSS file paths

### Maintenance

#### Updating Content
To update resume content:
1. Edit the relevant sections in `src/app/page.tsx`
2. Commit and push changes:
   ```bash
   git add .
   git commit -m "Update resume content"
   git push
   ```
3. Vercel will automatically redeploy

#### Adding New Features
To add new features:
1. Install additional dependencies if needed
2. Implement the feature
3. Test locally
4. Deploy following the same process

### Performance Optimization

Vercel automatically optimizes:
- Image optimization (using Next.js Image component)
- Code splitting
- Caching
- CDN distribution

For additional optimization:
- Use Next.js dynamic imports for large components
- Implement lazy loading for images
- Minimize third-party scripts

### Analytics Integration

To add analytics (optional):

1. **Google Analytics**:
   ```bash
   npm install @vercel/analytics
   ```
   Add to your layout:
   ```javascript
   import { Analytics } from '@vercel/analytics/react';
   
   // In your component
   <Analytics />
   ```

2. **Vercel Analytics**:
   - Enable in Vercel dashboard under "Analytics"
   - No additional code required

### Security Considerations

- Vercel provides automatic HTTPS
- Regular dependency updates:
  ```bash
  npm audit
  npm update
  ```
- Keep Next.js and other packages updated

### Cost

- **Free Tier**: Vercel's Hobby plan includes:
  - Unlimited deployments
  - 100GB bandwidth/month
  - Custom domains
  - SSL certificates
  - Edge Network CDN

- **Pro Tier**: Starting at $20/month for additional features and higher limits

### Support

- **Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Documentation**: [nextjs.org/docs](https://nextjs.org/docs)
- **Community**: Vercel Discord community and GitHub discussions

---

**Congratulations! Your modern resume website is now live! 🎉**