# Teaserfly React - Bundesliga Highlight Generator

## Overview

Teaserfly React is a dynamic thumbnail generator for Bundesliga football highlights. It creates professional-looking thumbnails with customizable text lines, team logos, color schemes, and layout options through URL query parameters.

## Architecture

### Component Structure

```
src/
├── components/
│   ├── Header.tsx     # Main content component (logos, text lines)
│   └── Logos.tsx      # Team logo handler with fallback logic
├── hooks/
│   └── useQueryParams.ts  # URL parameter parsing and state management
├── App.tsx            # Main app with layout rendering
├── main.tsx           # React app entry point
└── style.css          # Global styles and layout definitions
```

### Why This Architecture Works

1. **Separation of Concerns**: Each component has a single responsibility
2. **Reusability**: Components can be used across different layouts
3. **State Management**: Centralized URL parameter parsing with reactive updates
4. **Performance**: Memoized components prevent unnecessary re-renders

## Core Features

### 1. Dynamic Text Lines with Line Breaks

**How It Works:**
```typescript
// URL: ?headline=Line1%0ALine2%0ALine3%0ALine4
const lines = headline ? headline.split('\n').filter(line => line.trim() !== '') : [];
```

**Why This Approach:**
- **Single Parameter**: Clean URLs with one `headline` parameter instead of 4 separate ones
- **URL Encoding**: `%0A` is the URL-encoded newline character (`\n`)
- **Browser Compatibility**: URLSearchParams automatically decodes `%0A` to `\n`
- **Fallback Safety**: Provides default values for missing lines

**Example:**
```
?headline=Bundesliga+Highlights%0ABayern+vs+Dortmund%0ASaturday+3%3A00+PM%0AGoals+%26+Action
```
Results in:
- Line 1: "Bundesliga Highlights"
- Line 2: "Bayern vs Dortmund" 
- Line 3: "Saturday 3:00 PM"
- Line 4: "Goals & Action"

### 2. Smart Logo System

**Dual Logo Support:**
```typescript
// Both external URLs and local files supported
team1=https://upload.wikimedia.org/...  // External URL
team2=buli-logo_BVB.svg                // Local file from /bull/ folder
```

**Fallback Logic:**
1. **External URLs**: Direct loading from provided URL
2. **Local Files**: Automatic path resolution to `/bull/filename.svg`
3. **Error Handling**: Graceful fallback to default logos if loading fails
4. **Smart Display**: Second logo shows when any logo is provided

**Why This Works:**
- **Flexibility**: Supports both external and local logos
- **Performance**: Local logos load faster
- **Reliability**: Fallback system prevents broken images
- **Positioning**: CSS handles proper overlapping with `second` class

### 3. Layout System

**Two Layout Variants:**

#### Standard Layout
```typescript
<div className="thumbnail standard-layout">
  <img src="background.webp" className="background-img" />
  <Header /> // Contains logos + text lines
</div>
```

#### Special Layout  
```typescript
<div className="thumbnail special-layout">
  <img src="background.webp" className="background-img blurred" />
  <div className="special-inner">
    <div className="header">// Logos + play button only</div>
    <div className="image-frame">// Center image</div>
    <div className="footer">// Text lines at bottom</div>
  </div>
</div>
```

**Why Two Layouts:**
- **Standard**: Simple overlay design for quick content
- **Special**: Complex layout with image frame and separated footer
- **Consistency**: Same components, different positioning
- **Flexibility**: Choose layout based on content needs

### 4. Color Scheme System

**Four Style Variants:**
```css
.HL-Color-1 .HL-Line { color: var(--BULI-White); background: var(--BULI-Red); }
.HL-Color-2 .HL-Line { color: var(--BULI-Red); background: var(--BULI-White); }
.HL-Color-3 .HL-Line { color: var(--BULI-White); background: var(--BULI-Green); }
.HL-Color-4 .HL-Line { color: var(--BULI-Green); background: var(--BULI-White); }
```

**Highlight Inversion:**
```css
.HL-Color-1 .HL-Line.HL-Highlight { color: var(--BULI-Red); background: var(--BULI-White); }
```

**Why This System:**
- **Brand Consistency**: Uses official Bundesliga colors
- **Accessibility**: High contrast combinations
- **Flexibility**: 4 variants cover different design needs
- **Visual Hierarchy**: Highlight system draws attention to specific lines

### 5. Reactive State Management

**useQueryParams Hook:**
```typescript
export const useQueryParams = (): QueryParams => {
  const [currentHash, setCurrentHash] = useState(() => window.location.hash);
  
  useEffect(() => {
    const handleHashChange = () => {
      const newHash = window.location.hash;
      if (newHash !== currentHash) {
        setCurrentHash(newHash);
      }
    };
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentHash]);
  
  return useMemo(() => {
    // Parse parameters and return typed object
  }, [currentHash]);
};
```

**Why This Approach:**
- **Real-time Updates**: Automatically updates when URL changes
- **Performance**: Memoized parsing prevents unnecessary recalculations
- **Type Safety**: TypeScript interface ensures correct parameter types
- **HashRouter Compatible**: Works with React Router hash-based routing

## URL Parameter Reference

### Required Parameters
- `hl1`, `hl2`, `hl3`, `hl4`: Boolean flags to show/hide each line
  - Values: `true` or `false`
  - Example: `hl1=true&hl2=true&hl3=false&hl4=true`

### Optional Parameters
- `headline`: Text content with line breaks (`%0A`)
  - Format: `Line1%0ALine2%0ALine3%0ALine4`
  - Encoding: URL-encoded text with `%0A` for newlines

- `team1`, `team2`: Team logo URLs or filenames
  - External: `https://example.com/logo.svg`
  - Local: `buli-logo_BVB.svg` (automatically resolves to `/bull/buli-logo_BVB.svg`)

- `style`: Color scheme variant
  - Values: `variant1`, `variant2`, `variant3`, `variant4`
  - Default: `variant1`

- `highlight`: Which line to highlight with inverted colors
  - Values: `1`, `2`, `3`, `4`
  - Example: `highlight=2` highlights the second line

## Complete Example URLs

### Basic Example
```
http://localhost:5173/#/?headline=Match+Day+5%0ABayern+vs+BVB%0ASaturday+3PM%0AHighlights&hl1=true&hl2=true&hl3=true&hl4=true&style=variant1
```

### Advanced Example with Logos and Highlighting
```
http://localhost:5173/#/?headline=Bundesliga+Highlights%0ABayern+vs+Dortmund%0ASaturday+3%3A00+PM%0AGoals+%26+Action&team1=https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg&team2=buli-logo_BVB.svg&hl1=true&hl2=true&hl3=true&hl4=true&highlight=2&style=variant3
```

## How Each System Works

### 1. URL Parsing Flow
1. **Hash Change Detection**: Browser triggers `hashchange` event
2. **State Update**: `useQueryParams` hook updates `currentHash` state
3. **Parameter Parsing**: `URLSearchParams` extracts and decodes parameters
4. **Type Conversion**: Converts strings to appropriate types (boolean, number)
5. **Component Update**: React re-renders with new data

### 2. Line Break Processing
1. **URL Encoding**: Browser encodes `\n` as `%0A` in URL
2. **Automatic Decoding**: `URLSearchParams.get()` decodes `%0A` back to `\n`
3. **String Splitting**: `headline.split('\n')` creates array of lines
4. **Filtering**: Remove empty lines with `filter(line => line.trim() !== '')`
5. **Fallback Assignment**: Fill missing positions with defaults

### 3. Logo Loading Strategy
1. **URL Detection**: Check if URL starts with `http://` or `https://`
2. **Path Resolution**: Local files get `/bull/` prefix automatically
3. **Error Handling**: `onError` event triggers fallback to default logos
4. **State Tracking**: Prevent infinite error loops with error state flags

### 4. Layout Rendering
1. **Component Selection**: Same `Header` component used in both layouts
2. **Conditional Rendering**: Special layout duplicates footer logic inline
3. **CSS Positioning**: Layout-specific CSS classes handle positioning
4. **Responsive Design**: Layouts adapt to content dynamically

## Performance Optimizations

### 1. Memoization
```typescript
// Prevents unnecessary re-renders
const highlightLines = useMemo(() => {
  // Expensive JSX creation
}, [highlights, lines, highlightLine, colorClass]);

// Prevents object recreation
const highlights = useMemo(() => ({ hl1, hl2, hl3, hl4 }), [hl1, hl2, hl3, hl4]);
```

### 2. Component Memoization
```typescript
export const Header: React.FC<HeaderProps> = React.memo(({ ... }) => {
  // Component only re-renders when props actually change
});
```

### 3. Event Listener Optimization
```typescript
useEffect(() => {
  const handleHashChange = () => {
    // Only update if hash actually changed
    if (newHash !== currentHash) {
      setCurrentHash(newHash);
    }
  };
  // Cleanup prevents memory leaks
  return () => window.removeEventListener('hashchange', handleHashChange);
}, [currentHash]);
```

## Error Handling

### 1. Logo Loading Errors
- Automatic fallback to default logos
- Error state tracking prevents infinite loops
- Graceful degradation maintains layout

### 2. URL Parameter Validation
- Type checking with default fallbacks
- Invalid values default to safe options
- Missing parameters don't break functionality

### 3. Line Text Safety
- Empty lines are filtered out
- Missing lines get default values
- No crashes from malformed input

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint

# Preview production build
npm run preview
```

## Browser Compatibility

- **Modern Browsers**: Full support (Chrome 80+, Firefox 75+, Safari 13+)
- **URLSearchParams**: Native support for parameter parsing
- **CSS Custom Properties**: For dynamic theming
- **ES2020 Features**: Arrow functions, optional chaining, nullish coalescing

## Deployment Considerations

1. **Static Assets**: Ensure `/bull/` folder is accessible in production
2. **Routing**: HashRouter works with static hosting (GitHub Pages, Netlify)
3. **Base URL**: Configure Vite base path for subdirectory deployment
4. **Image Optimization**: Consider WebP format for better performance

This system provides a robust, flexible, and maintainable solution for generating dynamic Bundesliga highlight thumbnails with professional quality and extensive customization options.