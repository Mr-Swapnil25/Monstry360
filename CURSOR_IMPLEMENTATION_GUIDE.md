# Custom Cursor Implementation Guide

## Overview
This implementation adds custom cursors to the Monastery360 website using the provided cursor images (`cursor.png` and `hover-cursor.png`). The cursors are applied globally and automatically detect clickable elements.

## Files Modified

### 1. CSS Implementation (`client/src/index.css`)
- **Default cursor**: Applied to the `body` element using `cursor.png`
- **Hover cursor**: Applied to all clickable elements using `hover-cursor.png`
- **Comprehensive selectors**: Covers buttons, links, inputs, interactive elements, and custom classes
- **Touch device support**: Disables custom cursors on touch devices
- **Disabled element handling**: Ensures disabled elements show default cursor

### 2. TypeScript Utility (`client/src/lib/cursor.ts`)
- **Cursor management functions**: For programmatic cursor control
- **Element detection**: Automatically identifies clickable elements
- **Dynamic element support**: Handles dynamically added elements via MutationObserver
- **Touch device detection**: Gracefully handles touch devices
- **Image preloading**: Prevents cursor flickering

### 3. App Integration (`client/src/App.tsx`)
- **Initialization**: Cursor system initializes on app startup
- **Touch support**: Automatically detects and handles touch devices

### 4. Component Updates
- **MonasteryCard**: Added `monastery-card` class for cursor styling
- **Manuscript buttons**: Added `manuscript-item` class for cursor styling

## Cursor Behavior

### Default Cursor (`cursor.png`)
- Applied to: `body` element and all non-clickable elements
- Used when: Mouse is over regular content, disabled elements, or non-interactive areas

### Hover Cursor (`hover-cursor.png`)
- Applied to: All clickable elements including:
  - Buttons (`button`, `[role="button"]`)
  - Links (`a`)
  - Form inputs (`input`, `select`, `textarea`)
  - Interactive elements (`[tabindex]`, `[onclick]`)
  - Custom classes (`.clickable`, `.hover-elevate`, etc.)
  - Elements with data-testid patterns (`[data-testid*="button"]`)

### Special Cases
- **Focused inputs**: Show text cursor when focused
- **Disabled elements**: Show default cursor even if normally clickable
- **Touch devices**: Custom cursors are disabled automatically

## Testing Instructions

### 1. Basic Functionality Test
1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Navigate to the website** and verify:
   - Default cursor appears when hovering over text and non-clickable areas
   - Hover cursor appears when hovering over buttons, links, and interactive elements

### 2. Element-Specific Testing

#### Buttons
- **Test all buttons** on the homepage (Plan Your Journey, Explore Monasteries, etc.)
- **Test navigation buttons** in the header
- **Test footer buttons** (Subscribe, Emergency contacts)
- **Test monastery card buttons** (Learn More, Add to Trip)

#### Links
- **Test navigation links** in the header menu
- **Test footer links** in all sections
- **Test social media links** in the footer

#### Interactive Elements
- **Test manuscript cards** on the homepage
- **Test monastery cards** in the featured section
- **Test search functionality** in the header
- **Test language selector** dropdown
- **Test theme toggle** button

### 3. Dynamic Element Testing
1. **Navigate between pages** and verify cursors work on new content
2. **Test search results** - cursors should work on dynamically loaded results
3. **Test any modals or dropdowns** that appear dynamically

### 4. Edge Case Testing

#### Disabled Elements
- **Test disabled buttons** (if any exist) - should show default cursor
- **Test form validation** - disabled inputs should show default cursor

#### Focus States
- **Click on input fields** - should show text cursor when focused
- **Click on textareas** - should show text cursor when focused

#### Touch Device Testing
- **Test on mobile/tablet** - custom cursors should be disabled
- **Test with touch simulation** in browser dev tools

### 5. Performance Testing
1. **Check for cursor flickering** when hovering over elements
2. **Verify smooth transitions** between cursor states
3. **Test on slower connections** to ensure images load properly

### 6. Browser Compatibility Testing
Test on different browsers:
- **Chrome/Chromium**
- **Firefox**
- **Safari**
- **Edge**

## Troubleshooting

### Cursor Not Appearing
1. **Check image paths**: Ensure `cursor.png` and `hover-cursor.png` exist in `client/public/generated_images/`
2. **Check browser console**: Look for 404 errors for cursor images
3. **Verify CSS**: Check if cursor styles are being applied in browser dev tools

### Cursor Not Changing on Hover
1. **Check element selectors**: Verify the element has the correct classes or attributes
2. **Check CSS specificity**: Ensure hover cursor styles aren't being overridden
3. **Check JavaScript**: Verify the cursor utility is initializing properly

### Performance Issues
1. **Check image sizes**: Ensure cursor images are optimized (recommended: 32x32px)
2. **Check preloading**: Verify images are being preloaded to prevent flickering
3. **Check MutationObserver**: Ensure it's not causing performance issues

## Customization

### Adding New Clickable Elements
To add cursor support to new elements, either:
1. **Use existing classes**: Add `.clickable` or `.hover-elevate` classes
2. **Add to CSS selectors**: Update the CSS in `index.css`
3. **Use data attributes**: Add `data-testid` with "button", "link", or "click" in the name

### Modifying Cursor Images
1. **Replace images**: Update `cursor.png` and `hover-cursor.png` in `client/public/generated_images/`
2. **Update paths**: Modify the `CURSOR_IMAGES` object in `client/src/lib/cursor.ts`
3. **Adjust size**: Update the `cursor-size` CSS property if needed

### Disabling Cursors
To disable custom cursors:
1. **Comment out initialization**: Remove the `initializeCursorsWithTouchSupport()` call in `App.tsx`
2. **Remove CSS**: Comment out the cursor-related CSS in `index.css`

## Technical Details

### CSS Implementation
- Uses `url()` function to reference cursor images
- Includes fallback cursors (`auto`, `pointer`) for compatibility
- Uses CSS selectors to target various element types
- Includes media queries for touch device support

### TypeScript Implementation
- Provides programmatic control over cursor behavior
- Uses MutationObserver for dynamic element support
- Includes touch device detection
- Preloads images to prevent flickering

### Browser Support
- **Modern browsers**: Full support with custom cursors
- **Older browsers**: Falls back to default system cursors
- **Touch devices**: Automatically disables custom cursors
- **High DPI displays**: Cursors scale appropriately

## Maintenance

### Regular Checks
1. **Verify cursor images** are still accessible
2. **Test new components** to ensure they work with cursor system
3. **Check for CSS conflicts** when adding new styles
4. **Monitor performance** impact of MutationObserver

### Updates
1. **Add new element types** to CSS selectors as needed
2. **Update cursor utility** for new requirements
3. **Optimize images** if performance issues arise
4. **Test across browsers** when making changes
