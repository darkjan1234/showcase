# Deployment Guide - Active Theory Inspired Portfolio

This guide covers deploying your React portfolio to various platforms with analytics integration.

## 🚀 Pre-Deployment Checklist

### 1. Environment Variables Setup
- [ ] Google Analytics 4 Measurement ID configured
- [ ] Mixpanel token configured (if using)
- [ ] All project images added to `public/images/`
- [ ] Project data updated in `ProjectContext.js`

### 2. Build Optimization
- [ ] Run `npm run build` successfully
- [ ] Test production build locally
- [ ] Verify analytics tracking works
- [ ] Check responsive design on all devices

### 3. Performance Check
- [ ] Images optimized (WebP format recommended)
- [ ] Bundle size under 2MB
- [ ] Lighthouse score > 90
- [ ] All animations smooth on mobile

## 🌐 Deployment Platforms

### Vercel (Recommended)

**Why Vercel?**
- Automatic deployments from Git
- Built-in performance optimizations
- Edge functions support
- Excellent React support

**Steps:**
1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel --prod
   ```

4. **Add Environment Variables**
   - Go to Vercel dashboard
   - Select your project
   - Go to Settings > Environment Variables
   - Add your analytics tokens

**Vercel Configuration (`vercel.json`):**
```json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "build"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

### Netlify

**Steps:**
1. **Connect Repository**
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your repository

2. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `build`

3. **Environment Variables**
   - Go to Site settings > Environment variables
   - Add your analytics tokens

4. **Deploy**
   - Automatic deployment on Git push

**Netlify Configuration (`netlify.toml`):**
```toml
[build]
  publish = "build"
  command = "npm run build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

### GitHub Pages

**Steps:**
1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add Deploy Script**
   Add to `package.json`:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     },
     "homepage": "https://yourusername.github.io/repository-name"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

### AWS S3 + CloudFront

**Steps:**
1. **Create S3 Bucket**
   - Enable static website hosting
   - Set index document to `index.html`

2. **Build and Upload**
   ```bash
   npm run build
   aws s3 sync build/ s3://your-bucket-name --delete
   ```

3. **CloudFront Distribution**
   - Create distribution pointing to S3 bucket
   - Set error pages to redirect to `index.html`

## 📊 Analytics Configuration

### Google Analytics 4

**Production Setup:**
1. **Create GA4 Property**
   - Go to Google Analytics
   - Create new property
   - Get Measurement ID

2. **Environment Variable**
   ```env
   REACT_APP_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```

3. **Verify Tracking**
   - Use GA4 Real-time reports
   - Check custom events are firing

### Mixpanel

**Production Setup:**
1. **Create Project**
   - Go to Mixpanel dashboard
   - Create new project
   - Get project token

2. **Environment Variable**
   ```env
   REACT_APP_MIXPANEL_TOKEN=your_token
   ```

3. **Test Events**
   - Use Mixpanel Live View
   - Verify custom events

## 🔧 Performance Optimization

### Image Optimization

**Before Deployment:**
```bash
# Install image optimization tools
npm install -g imagemin-cli imagemin-webp

# Optimize images
imagemin public/images/*.jpg --out-dir=public/images --plugin=webp
```

### Bundle Analysis

**Analyze Bundle Size:**
```bash
npm install -g webpack-bundle-analyzer
npm run build
npx webpack-bundle-analyzer build/static/js/*.js
```

### Lighthouse Optimization

**Key Metrics to Achieve:**
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 90
- SEO: > 90

## 🌍 Custom Domain Setup

### Vercel Custom Domain
1. Go to Vercel dashboard
2. Select project > Settings > Domains
3. Add your domain
4. Update DNS records as instructed

### Netlify Custom Domain
1. Go to Site settings > Domain management
2. Add custom domain
3. Update DNS records

### SSL Certificate
- Both Vercel and Netlify provide automatic SSL
- For custom setups, use Let's Encrypt

## 📈 Monitoring & Analytics

### Performance Monitoring
- **Vercel Analytics**: Built-in performance monitoring
- **Google PageSpeed Insights**: Regular performance checks
- **Web Vitals**: Core web vitals tracking

### Error Tracking
- **Sentry**: For error monitoring
- **LogRocket**: For session replay
- **Google Analytics**: For user behavior

### Uptime Monitoring
- **UptimeRobot**: Free uptime monitoring
- **Pingdom**: Advanced monitoring
- **StatusPage**: Status page creation

## 🔒 Security Considerations

### Environment Variables
- Never commit `.env` files
- Use platform-specific environment variable settings
- Rotate tokens regularly

### Content Security Policy
Add to `public/index.html`:
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;">
```

### HTTPS Enforcement
- Always use HTTPS in production
- Set up automatic redirects
- Use HSTS headers

## 🚨 Troubleshooting

### Common Issues

**Build Failures:**
- Check Node.js version (16+)
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall

**Analytics Not Working:**
- Verify environment variables are set
- Check browser console for errors
- Test in incognito mode

**Performance Issues:**
- Optimize images
- Enable gzip compression
- Use CDN for assets

**Mobile Issues:**
- Test on real devices
- Check touch interactions
- Verify responsive design

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section
2. Review deployment platform documentation
3. Test locally first
4. Check browser console for errors
