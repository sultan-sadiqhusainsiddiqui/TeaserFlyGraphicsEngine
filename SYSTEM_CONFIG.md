# System Configuration Documentation

> **⚠️ IMPORTANT**: This document contains critical system configuration information for future-proofing and maintaining consistency across the Teaserfly React project. Any changes to the system should be documented here.

## 🏗️ Core System Architecture

### Project Structure Standards
```
teaserfly-react/
├── .github/                    # GitHub automation and templates
│   ├── workflows/             # CI/CD pipeline definitions
│   └── ISSUE_TEMPLATE/        # Standardized issue templates
├── public/                    # Static assets (NEVER change structure)
│   ├── bundesliga/           # Team logos (SVG format only)
│   ├── emojis/bild-play/     # Emoji assets (PNG format only)
│   ├── img/                  # Background images and icons
│   └── fonts/                # Custom font files
├── src/                      # Application source code
│   ├── components/           # React template components
│   ├── hooks/                # Reusable business logic
│   └── style.css            # Global styles and color definitions
└── dist/                     # Production build output (auto-generated)
```

## 🎨 Template Family System

### Naming Conventions (CRITICAL - DO NOT CHANGE)
```typescript
// Template Component Naming Pattern
[TemplateFamily][Variant].tsx

// Examples:
BundesligaEnhanced.tsx    // Standard Bundesliga layout
BundesligaSpecial.tsx     // Special Bundesliga layout with blur
BildPlayEnhanced.tsx      // Standard Bild Play emoji layout

// Future template families must follow this pattern:
PremierLeagueEnhanced.tsx
LaLigaEnhanced.tsx
SerieASpecial.tsx
```

### Color Variant System
```typescript
// Bundesliga: 4 variants (v1-v4)
'v1' | 'v2' | v3' | 'v4'

// Bild Play: 7 variants (variant1-variant7)  
'variant1' | 'variant2' | 'variant3' | 'variant4' | 'variant5' | 'variant6' | 'variant7'

// CSS Classes (NEVER CHANGE):
.HL-Color-1 through .HL-Color-4    // Bundesliga colors
.BILD-Color-1 through .BILD-Color-7 // Bild Play colors
```

### URL Parameter Schema (BACKWARD COMPATIBILITY REQUIRED)
```typescript
interface QueryParams {
  // Text content
  h?: string;           // Main headline
  l2?: string;          // Line 2
  l3?: string;          // Line 3  
  l4?: string;          // Line 4
  
  // Assets
  t1?: string;          // Team 1 code (Bundesliga)
  t2?: string;          // Team 2 code (Bundesliga)
  emj?: string;         // Emoji key (Bild Play)
  
  // Styling
  s?: string;           // Style variant
  show?: string;        // Visible lines (e.g., "123")
  
  // Layout
  layout?: string;      // Layout variant (e.g., "special")
}
```

## 📁 Asset Management Rules

### File Naming Standards (STRICTLY ENFORCED)
```bash
# Team Logos (SVG format only)
public/bundesliga/[teamcode].svg
# Examples: fcb.svg, bvb.svg, rbl.svg
# RULE: Always lowercase, 3-character team codes

# Emojis (PNG format only)  
public/emojis/bild-play/[descriptive-name].png
# Examples: freude.png, solustig.png, wuetend.png
# RULE: Descriptive German words, lowercase, no numbers

# Background Images
public/img/[purpose].[extension]
# Examples: background.webp, BILD_playbutton.svg
# RULE: Descriptive purpose, maintain existing naming
```

### Asset Loading Patterns
```typescript
// Template for asset path resolution
const getAssetPath = (assetKey: string, assetType: string): string => {
  switch(assetType) {
    case 'bundesliga': return `/bundesliga/${assetKey.toLowerCase()}.svg`;
    case 'bildplay': return `/emojis/bild-play/${assetKey}.png`;  
    case 'background': return `/img/${assetKey}`;
    default: return fallbackWhiteCircle;
  }
};
```

## 🔧 Build System Configuration

### Vite Configuration (vite.config.ts)
```typescript
export default defineConfig({
  plugins: [react()],
  // CRITICAL: Different base paths for dev vs production
  base: process.env.NODE_ENV === 'production' ? '/teaserfly-react/' : './',
  build: {
    outDir: 'dist',           // Must match GitHub Pages expectation
    assetsDir: 'assets',      // Standard Vite assets directory
    sourcemap: false          // Disable for production builds
  }
})
```

### TypeScript Configuration Standards
```json
{
  "compilerOptions": {
    "target": "ES2020",           // Modern browser support
    "jsx": "react-jsx",           // React 18+ JSX transform
    "strict": true,               // Full TypeScript strictness
    "noUnusedLocals": true,       // Enforce clean code
    "moduleResolution": "bundler" // Vite compatibility
  }
}
```

## 🤖 CI/CD Pipeline Configuration

### GitHub Actions Workflow Standards
```yaml
# File: .github/workflows/deploy.yml
name: Deploy to GitHub Pages
on:
  push:
    branches: [ main ]          # Deploy only from main
permissions:
  contents: read                # Required for checkout
  pages: write                  # Required for GitHub Pages
  id-token: write              # Required for deployment

# CRITICAL: Node.js version must match development environment
- uses: actions/setup-node@v4
  with:
    node-version: '18'          # Keep consistent across all workflows
    cache: 'npm'               # Speed up builds
```

### Deployment Process (AUTOMATED)
1. **Trigger**: Push to main branch
2. **Build Steps**:
   - Install dependencies (`npm ci`)
   - Run linting (`npm run lint`)
   - Type checking (`npx tsc --noEmit --skipLibCheck`)
   - Production build (`npm run build`)
   - Deploy to GitHub Pages
3. **Result**: Live at `https://fsgiven.github.io/teaserfly-react/`

## 🎯 Component Development Standards

### Component Template Structure
```typescript
import React, { useMemo } from 'react';
import { QueryParams } from '../hooks/useQueryParams';
import { useHighlightLines } from '../hooks/useHighlightLines';

interface [ComponentName]Props {
  /** Parsed URL parameters */
  params: QueryParams;
  /** Optional background image URL */
  backgroundImageUrl?: string;
}

/**
 * [ComponentName] - [Brief description]
 * 
 * Features:
 * - [List key features]
 * 
 * @param props - Component properties
 * @returns Rendered template
 */
export const [ComponentName]: React.FC<[ComponentName]Props> = React.memo(({ 
  params,
  backgroundImageUrl = '/img/background.webp' 
}) => {
  // Component implementation
});

[ComponentName].displayName = '[ComponentName]';
```

### Performance Standards (REQUIRED)
- **React.memo**: All template components must be memoized
- **useMemo**: Expensive calculations must be cached
- **Error Boundaries**: Asset loading must have fallbacks
- **Bundle Size**: Keep main bundle under 200KB gzipped

## 🎨 Styling System Configuration

### CSS Custom Properties (Root Variables)
```css
:root {
  /* Bundesliga Colors (DO NOT MODIFY) */
  --hl-color-1: #FF0000;      /* Red background */
  --hl-color-2: #FFFFFF;      /* White background */  
  --hl-color-3: #00FF00;      /* Green background */
  --hl-color-4: #FFFFFF;      /* White background (green accent) */
  
  /* Bild Play Colors (DO NOT MODIFY) */
  --bild-color-1: #e6700f;    /* Orange */
  --bild-color-2: #9362ae;    /* Purple */
  --bild-color-3: #a11209;    /* Dark Red */
  --bild-color-4: #5b6731;    /* Green */
  --bild-color-5: #476bbc;    /* Blue */
  --bild-color-6: #ffffff;    /* White */
  --bild-color-7: #000000;    /* Black */
}
```

### Layout Dimensions (FIXED - DO NOT CHANGE)
```css
.thumbnail {
  width: 193px;               /* Standard template width */
  height: 344px;              /* Standard template height */
  position: relative;
  overflow: hidden;
}

.club-logo, .bild-emoji {
  width: 38px;                /* Standard icon size */
  height: 38px;
  border-radius: 4px;
}
```

## 🔐 Security & Quality Standards

### Package Security
- **npm audit**: Must pass with no high-severity vulnerabilities
- **Dependency updates**: Monthly security patch updates required
- **No direct dependencies**: on unmaintained packages

### Code Quality Gates
```bash
# All commits must pass:
npm run lint                  # ESLint with zero warnings
npx tsc --noEmit             # TypeScript compilation check
npm run build                # Production build verification
```

## 🚀 Future Template Family Guidelines

### Adding New Template Families
1. **Create component**: `[NewFamily]Enhanced.tsx`
2. **Add color variants**: Minimum 4, maximum 7 variants
3. **Define CSS classes**: `.[FAMILY]-Color-[N]` pattern
4. **Update QueryParams**: Add new parameters if needed
5. **Add assets**: Follow naming conventions
6. **Update documentation**: README.md and this file

### Asset Requirements for New Families
```typescript
interface NewTemplateFamilyAssets {
  // Required
  logoCount: number;          // Minimum 10, recommended 20+
  colorVariants: number;      // Between 4-7 variants
  backgroundImage: string;    // WebP format preferred
  
  // Optional
  specialLayouts?: boolean;   // Alternative layout variants
  customIcons?: string[];     // Additional icon assets
}
```

## 📋 Maintenance Procedures

### Monthly Tasks
- [ ] Update npm dependencies
- [ ] Run security audit
- [ ] Check GitHub Actions status
- [ ] Verify live deployment
- [ ] Update documentation if needed

### Before Major Changes
- [ ] Create feature branch
- [ ] Update this configuration document
- [ ] Test all template families
- [ ] Verify backward compatibility
- [ ] Update README.md

### Emergency Procedures
- **Broken deployment**: Revert to last working commit
- **Asset loading fails**: Check file paths and names
- **Build failures**: Verify Node.js and npm versions
- **GitHub Actions fails**: Check permissions and secrets

## ⚠️ CRITICAL WARNINGS

### NEVER CHANGE These Configurations:
1. **Asset directory structure** - Will break all existing URLs
2. **CSS class names** - Will break all color variants  
3. **URL parameter names** - Will break backward compatibility
4. **Component export names** - Will break imports
5. **Build output directory** - Will break GitHub Pages

### ALWAYS MAINTAIN:
1. **Backward compatibility** with existing URLs
2. **Asset naming conventions** for consistency
3. **TypeScript strict mode** for code quality
4. **React.memo optimization** for performance
5. **Comprehensive documentation** for future developers

---

**📝 Last Updated**: September 5, 2025  
**👤 Maintainer**: System Configuration Team  
**🔄 Review Schedule**: Monthly  
**🚨 Critical System Document**: Changes require team approval

---

> **Remember**: This system powers dynamic content creation. Configuration changes can break existing integrations and URLs. Always test thoroughly and maintain backward compatibility.