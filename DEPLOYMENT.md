# Deployment Guide

## Quick Deploy Options

### Vercel (Recommended)
The easiest way to deploy your Next.js app:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod
```

### Docker

```dockerfile
# Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package*.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

## Environment Variables

Create a `.env.local` file for local development:

```env
# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=your-api-url

# Analytics (Optional)
NEXT_PUBLIC_GA_ID=your-google-analytics-id

# Email Service (Optional)
EMAIL_SERVICE_API_KEY=your-email-service-key
```

## Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Performance Optimization

1. **Image Optimization**: Use Next.js Image component for automatic optimization
2. **Code Splitting**: Automatically handled by Next.js
3. **Lazy Loading**: Components are loaded on-demand
4. **Caching**: Configure proper cache headers in production

## Pre-deployment Checklist

- [ ] Update all placeholder content
- [ ] Add real images and logos
- [ ] Configure environment variables
- [ ] Test on multiple devices and browsers
- [ ] Run `npm run build` to check for errors
- [ ] Optimize images and assets
- [ ] Set up analytics tracking
- [ ] Configure SEO metadata
- [ ] Test all links and CTAs
- [ ] Set up error monitoring (e.g., Sentry)

## Post-deployment

1. Test all functionality in production
2. Monitor performance metrics
3. Set up uptime monitoring
4. Configure CDN if needed
5. Set up SSL certificate (usually automatic with Vercel/Netlify)

## Custom Domain

### Vercel
1. Go to your project settings
2. Navigate to Domains
3. Add your custom domain
4. Update DNS records as instructed

### Netlify
1. Go to Domain settings
2. Add custom domain
3. Configure DNS records

## Monitoring

Recommended tools:
- **Vercel Analytics**: Built-in performance monitoring
- **Google Analytics**: User behavior tracking
- **Sentry**: Error tracking
- **Hotjar**: User experience insights

## Support

For deployment issues, check:
- Next.js documentation: https://nextjs.org/docs
- Vercel documentation: https://vercel.com/docs
- Netlify documentation: https://docs.netlify.com
