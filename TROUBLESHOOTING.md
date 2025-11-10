# Troubleshooting Guide

## Issue: Black Screen / No Text Visible

### Problem Fixed ✅
The issue was caused by:
1. **Cached error state** in Next.js development server
2. **CSS @apply directives** that weren't compiling correctly
3. **Missing 'use client' directive** in not-found.tsx

### Solutions Applied:
1. ✅ Replaced `@apply` directives with direct CSS in globals.css
2. ✅ Added explicit `text-white` class to main element
3. ✅ Added `'use client'` to not-found.tsx
4. ✅ Restarted development server to clear cache

### If Issues Persist:

#### 1. Clear Next.js Cache
```bash
rm -rf .next
npm run dev
```

#### 2. Clear Browser Cache
- Hard refresh: `Cmd + Shift + R` (Mac) or `Ctrl + Shift + R` (Windows)
- Or open DevTools > Network tab > Check "Disable cache"

#### 3. Check Browser Console
- Open DevTools (F12)
- Look for JavaScript errors
- Check Network tab for failed CSS/JS requests

#### 4. Verify Tailwind is Working
Add this test to any component:
```tsx
<div className="bg-red-500 text-white p-4">
  TEST - If you see this in red, Tailwind is working
</div>
```

#### 5. Check Terminal for Errors
Look for:
- Compilation errors
- Module not found errors
- TypeScript errors

## Common Issues

### Text Not Visible
**Symptom**: Black screen, no text
**Solution**: 
- Ensure `text-white` class is on parent elements
- Check that globals.css has `color: #ffffff` on body
- Verify Tailwind config includes all component paths

### Components Not Rendering
**Symptom**: Blank sections
**Solution**:
- Check browser console for React errors
- Verify all imports are correct
- Ensure 'use client' is added to components using hooks/events

### Styles Not Applying
**Symptom**: Unstyled content
**Solution**:
- Verify tailwind.config.ts content paths include your files
- Check that globals.css is imported in layout.tsx
- Clear .next cache and rebuild

### Icons Not Showing
**Symptom**: Missing icons
**Solution**:
- Verify iconsax-react is installed: `npm list iconsax-react`
- Check import statements are correct
- Try reinstalling: `npm install iconsax-react`

### Animations Not Working
**Symptom**: No smooth transitions
**Solution**:
- Verify framer-motion is installed: `npm list framer-motion`
- Check that components using motion are client components
- Ensure 'use client' directive is at top of file

## Development Server Issues

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Regenerate TypeScript types
rm -rf .next
npm run dev
```

## Build Issues

### Build Fails
```bash
# Check for errors
npm run build

# Common fixes:
# 1. Fix TypeScript errors
# 2. Remove unused imports
# 3. Check for missing dependencies
```

### Production Build Different from Dev
- Clear .next folder
- Check environment variables
- Verify all dependencies are in package.json (not devDependencies)

## Performance Issues

### Slow Initial Load
- Check bundle size: `npm run build`
- Optimize images
- Lazy load heavy components

### Animations Laggy
- Reduce blur effects
- Simplify animations
- Check browser performance

## Getting Help

If issues persist:

1. **Check Terminal Output**
   - Look for specific error messages
   - Note the file and line number

2. **Check Browser Console**
   - Look for JavaScript errors
   - Check Network tab for failed requests

3. **Verify Installation**
   ```bash
   npm list
   # Ensure all packages are installed
   ```

4. **Test in Different Browser**
   - Try Chrome, Firefox, Safari
   - Check if issue is browser-specific

5. **Check Node Version**
   ```bash
   node --version
   # Should be 18.x or higher
   ```

## Quick Fixes Checklist

- [ ] Restart development server
- [ ] Clear browser cache (hard refresh)
- [ ] Delete .next folder and restart
- [ ] Check terminal for errors
- [ ] Check browser console for errors
- [ ] Verify all dependencies installed
- [ ] Check that globals.css is imported
- [ ] Verify 'use client' on interactive components
- [ ] Check Tailwind config paths
- [ ] Try different browser

## Contact

If you continue to experience issues:
- Check Next.js documentation: https://nextjs.org/docs
- Check Tailwind CSS documentation: https://tailwindcss.com/docs
- Check Framer Motion documentation: https://www.framer.com/motion

---

**Last Updated**: Fixed black screen issue - November 2024
