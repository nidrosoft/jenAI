# Project Structure

```
JenAILanding/
├── app/                          # Next.js App Router
│   ├── globals.css              # Global styles with Tailwind
│   ├── layout.tsx               # Root layout component
│   └── page.tsx                 # Home page (main landing page)
│
├── components/                   # React components
│   ├── Navigation.tsx           # Sticky navigation header
│   ├── Hero.tsx                 # Hero section with CTA
│   ├── ProblemStatement.tsx     # Problem cards section
│   ├── SolutionOverview.tsx     # Solution highlights
│   ├── CoreFeatures.tsx         # Feature grid (9 features)
│   ├── MobileApp.tsx            # Mobile app showcase
│   ├── TargetAudience.tsx       # User personas
│   ├── CompetitiveAdvantage.tsx # Competitive advantages
│   ├── SocialProof.tsx          # Testimonials
│   ├── Pricing.tsx              # Pricing tiers
│   ├── FinalCTA.tsx             # Final call-to-action
│   └── Footer.tsx               # Site footer
│
├── lib/                          # Utility functions and configs
│   ├── animations.ts            # Framer Motion animation variants
│   ├── constants.ts             # Site-wide constants
│   └── utils.ts                 # Helper functions
│
├── public/                       # Static assets (add images here)
│
├── .eslintrc.json               # ESLint configuration
├── .gitignore                   # Git ignore rules
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies and scripts
├── postcss.config.js            # PostCSS configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── README.md                    # Project documentation
├── DEPLOYMENT.md                # Deployment guide
└── PROJECT_STRUCTURE.md         # This file
```

## Component Breakdown

### Navigation (Navigation.tsx)
- Sticky header with scroll effect
- Logo and navigation links
- CTA button
- Responsive mobile menu (placeholder)

### Hero (Hero.tsx)
- Animated headline with gradient text
- Subheadline and supporting text
- Primary and secondary CTA buttons
- Dashboard preview mockup
- Animated background elements
- Scroll indicator

### Problem Statement (ProblemStatement.tsx)
- Section header
- 5 problem cards in grid layout
- Icons from IconSax
- Hover animations

### Solution Overview (SolutionOverview.tsx)
- Section header
- 3 differentiator cards
- Connected layout with visual flow
- Gradient backgrounds

### Core Features (CoreFeatures.tsx)
- Section header
- 9 feature cards in 3x3 grid
- Category badges
- Hover effects and animations

### Mobile App (MobileApp.tsx)
- Two-column layout
- Feature list with icons
- Phone mockup with UI
- Floating animations

### Target Audience (TargetAudience.tsx)
- Section header
- 3 persona cards
- Benefits list for each persona
- Gradient overlays

### Competitive Advantage (CompetitiveAdvantage.tsx)
- Section header
- 4 advantage cards in 2x2 grid
- Icon highlights
- Hover effects

### Social Proof (SocialProof.tsx)
- Section header
- 3 testimonial cards
- Star ratings
- Metrics badges
- Author information

### Pricing (Pricing.tsx)
- Section header
- 3 pricing tiers
- Feature lists
- Popular badge
- CTA buttons

### Final CTA (FinalCTA.tsx)
- Headline and description
- Primary and secondary CTAs
- Contact information
- Statistics showcase
- Animated background

### Footer (Footer.tsx)
- Brand information
- Navigation columns (Product, Company, Resources)
- Social media links
- Legal links
- Copyright notice

## Styling Approach

### Color System
- **Primary**: Teal (#14B8A6) - Main brand color
- **Background**: Pure Black (#000000)
- **Cards**: Dark Gray (#111111)
- **Borders**: Subtle Gray (#1F1F1F)

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, large sizes (4xl - 8xl)
- **Body**: Regular weight, readable sizes
- **Gradient Text**: Primary color gradient for emphasis

### Animations
- **Framer Motion**: Smooth page transitions
- **Scroll Animations**: Elements animate on scroll
- **Hover Effects**: Interactive card animations
- **Background Effects**: Subtle floating elements

### Responsive Design
- **Mobile First**: Base styles for mobile
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Grid Layouts**: Responsive column counts
- **Typography**: Scaled font sizes

## Key Features

1. **Performance Optimized**
   - Server-side rendering
   - Automatic code splitting
   - Image optimization ready
   - Minimal bundle size

2. **SEO Ready**
   - Semantic HTML
   - Meta tags configured
   - Proper heading hierarchy
   - Alt text placeholders

3. **Accessibility**
   - Keyboard navigation
   - ARIA labels ready
   - Color contrast compliant
   - Screen reader friendly

4. **Developer Experience**
   - TypeScript for type safety
   - ESLint for code quality
   - Modular component structure
   - Reusable utilities

## Customization Guide

### Changing Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    DEFAULT: '#YOUR_COLOR',
    dark: '#YOUR_DARK_COLOR',
    light: '#YOUR_LIGHT_COLOR',
  }
}
```

### Adding New Sections
1. Create component in `components/`
2. Import in `app/page.tsx`
3. Add to page layout
4. Update navigation if needed

### Modifying Content
- Text content: Edit component files directly
- Images: Add to `public/` and reference
- Icons: Use IconSax library components
- Animations: Modify in component or `lib/animations.ts`

### Adding Integrations
- Analytics: Add to `app/layout.tsx`
- Forms: Create new components
- API calls: Add to `lib/` utilities
- Third-party scripts: Add to layout

## Best Practices

1. **Component Organization**
   - One component per file
   - Clear, descriptive names
   - Proper TypeScript types

2. **Styling**
   - Use Tailwind utility classes
   - Custom utilities in globals.css
   - Consistent spacing scale

3. **Performance**
   - Lazy load heavy components
   - Optimize images before adding
   - Minimize client-side JavaScript

4. **Maintenance**
   - Keep dependencies updated
   - Document custom changes
   - Test across browsers
   - Monitor performance metrics
