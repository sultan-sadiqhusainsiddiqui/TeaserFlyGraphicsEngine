# Teaserfly React - Bundesliga Thumbnail Generator

A React-based dynamic thumbnail generator for Bundesliga highlights with customizable text lines, team logos, and color schemes.

## Quick Start

```bash
npm install
npm run dev
```

Visit: `http://localhost:5173/`

## URL Parameters

### Text Content
- `h` - First line text (headline)
- `l2` - Second line text  
- `l3` - Third line text
- `l4` - Fourth line text

### Team Logos
- `t1` - First team logo (URL or filename from `/bull/` folder)
- `t2` - Second team logo (URL or filename from `/bull/` folder)

### Display Control
- `show` - Which lines to display (combine numbers: `12`, `134`, `1234`)
- `hi` - Which line to highlight with inverted colors (`1`, `2`, `3`, `4`)
- `s` - Style variant (`v1`, `v2`, `v3`, `v4`)

## Style Variants

- `v1` - White text on red background
- `v2` - Red text on white background  
- `v3` - White text on green background
- `v4` - Green text on white background

## Example URLs

Basic example:
```
http://localhost:5173/#/?h=Bundesliga+Highlight&show=1
```

Full example:
```
http://localhost:5173/#/?h=Bayern+München&l2=vs+Borussia+Dortmund&l3=Highlights&l4=Matchday+5&t1=buli-logo_FCB.svg&t2=buli-logo_BVB.svg&s=v1&show=1234&hi=1
```

Multi-line display:
```
http://localhost:5173/#/?h=Der+Klassiker&l2=Bayern+vs+BVB&show=12&s=v2
```

## Available Team Logos

All logos are in `/public/bull/` folder:
- `buli-logo_FCB.svg` - Bayern München
- `buli-logo_BVB.svg` - Borussia Dortmund
- `buli-logo_B04.svg` - Bayer Leverkusen
- `buli-logo_RBL.svg` - RB Leipzig
- And 14 more team logos...

## Technical Details

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: HashRouter (static hosting compatible)
- **Styling**: CSS with custom properties
- **Performance**: Memoized components and hooks

## Build & Deploy

```bash
npm run build
```

Output goes to `/dist` folder, ready for static hosting.