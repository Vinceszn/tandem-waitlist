# Deployment Guide for Tandem Waitlist Website

This guide provides instructions for deploying the Tandem waitlist website to various hosting platforms.

## Pre-deployment Checklist

Before deploying, ensure the following:

1. [ ] Supabase is properly configured in `js/supabase.js`
2. [ ] The `waitlist` table exists in your Supabase database
3. [ ] Row Level Security (RLS) policies are set up correctly
4. [ ] All assets (images, favicons) are included in the `assets/` folder
5. [ ] All links in the HTML are relative (no absolute paths)
6. [ ] The website works correctly when served locally

## Deployment Options

### 1. Vercel (Recommended)

Vercel is the easiest option for deploying static websites.

**Steps:**
1. Sign up for a free account at [vercel.com](https://vercel.com)
2. Install the Vercel CLI: `npm install -g vercel`
3. Navigate to your project directory: `cd waitlist-website`
4. Deploy with: `vercel --prod`

**Benefits:**
- Automatic SSL
- Global CDN
- Automatic optimizations
- Easy custom domain setup

### 2. Netlify

Netlify is another excellent option for static site hosting.

**Steps:**
1. Sign up for a free account at [netlify.com](https://netlify.com)
2. Drag and drop the `waitlist-website` folder to the Netlify dashboard
3. Or use the CLI:
   - Install Netlify CLI: `npm install -g netlify-cli`
   - Navigate to your project: `cd waitlist-website`
   - Deploy: `netlify deploy --prod`

**Benefits:**
- Drag-and-drop deployment
- Built-in form handling
- Automatic SSL
- Custom domain support

### 3. GitHub Pages

If you're using GitHub, GitHub Pages is a good free option.

**Steps:**
1. Create a GitHub repository for your project
2. Push your `waitlist-website` folder to the repository
3. Go to repository Settings → Pages
4. Select your source branch (usually main)
5. Your site will be available at `https://username.github.io/repository-name/`

**Note:** If deploying to a subdirectory, you may need to update the paths in `index.html` to be relative.

### 4. Firebase Hosting

Firebase Hosting provides fast and secure hosting for static assets.

**Steps:**
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Navigate to your project: `cd waitlist-website`
3. Initialize Firebase: `firebase init hosting`
4. Deploy: `firebase deploy`

### 5. AWS S3 + CloudFront

For more advanced users wanting full control.

**Steps:**
1. Create an S3 bucket
2. Configure it for static website hosting
3. Upload all files from the `waitlist-website` folder
4. (Optional) Set up CloudFront for CDN and custom SSL

## Post-deployment Verification

After deployment, verify that:

1. [ ] The website loads correctly
2. [ ] All images and assets are displayed
3. [ ] The waitlist form submits successfully
4. [ ] The counter updates correctly
5. [ ] No console errors appear
6. [ ] The site is accessible on mobile devices

## Custom Domain Setup

Most hosting platforms allow you to use a custom domain:

1. Purchase a domain (if you don't have one)
2. Update your DNS settings according to your hosting provider's instructions
3. Add your domain to your hosting platform's settings
4. Wait for DNS propagation (can take up to 48 hours)

## Troubleshooting

Common deployment issues:

1. **Broken Images**: Ensure all asset paths are relative
2. **Form Not Working**: Verify Supabase credentials and database setup
3. **Slow Loading**: Check image sizes and optimize if necessary
4. **Mobile Issues**: Test on various devices and screen sizes

## Performance Optimization

To optimize your deployed site:

1. Compress images (especially `tandem-dashboard.png`)
2. Minify CSS and JavaScript files
3. Enable gzip compression on your hosting platform
4. Use a CDN for global distribution

## Security Considerations

1. Ensure your Supabase anon key is only used for read operations
2. Never expose service role keys in client-side code
3. Use HTTPS (most modern hosting platforms provide this automatically)
4. Regularly update your dependencies

## Support

If you encounter issues after deployment, check:

1. Browser console for JavaScript errors
2. Network tab for failed requests
3. Hosting platform logs
4. Supabase dashboard for database errors