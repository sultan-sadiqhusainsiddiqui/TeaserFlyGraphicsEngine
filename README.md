# Teaserfly React - Bundesliga Thumbnail Generator

A React-based dynamic thumbnail generator for Bundesliga highlights with customizable text lines, team logos, and color schemes.

## Quick Start

```bash
npm install
npm run dev
```

Visit: `http://localhost:5173/`

## URL Parameters

### Clustered Format (Recommended)
Use single `c` parameter with format: `text.teams.style.display.image`

**Format:** `c=[line1|line2|line3|line4].[team1,team2].[1-4].[show+highlight].[x,y,zoom]`

**Example:**
```
http://localhost:5173/#/?c=Bayern+München|vs+Borussia+Dortmund|Highlights|Matchday+5.FCB,BVB.1.1234+1.100,50,1.5
```

### Individual Parameters (Legacy)
- `h` - First line text
- `l2`, `l3`, `l4` - Additional lines
- `t1`, `t2` - Team logos
- `show` - Lines to display (`12`, `134`, `1234`)
- `hi` - Highlight line (`1`, `2`, `3`, `4`)
- `s` - Style variant (`v1`, `v2`, `v3`, `v4`)

## Clustered Parameter Breakdown

1. **Text**: `line1|line2|line3|line4` (pipe-separated, empty parts skipped)
2. **Teams**: `team1,team2` (comma-separated, use logo filenames or URLs)
3. **Style**: `1-4` (1=red/white, 2=white/red, 3=green/white, 4=white/green)
4. **Display**: `show+highlight` (e.g., `123+2` = show lines 1,2,3, highlight line 2)
5. **Image**: `x,y,zoom` (positioning: x-offset from center, y-offset from center, zoom level)

## Example URLs - All Scenarios

### Text Line Variations
**Single line:**
```
http://localhost:5173/#/?c=Highlights.FCB,BVB.1.1..
```

**Two lines:**
```
http://localhost:5173/#/?c=Bayern+München|vs+Borussia+Dortmund.FCB,BVB.1.12..
```

**Three lines:**
```
http://localhost:5173/#/?c=Der+Klassiker|Bayern+München|vs+Borussia+Dortmund.FCB,BVB.1.123..
```

**Four lines:**
```
http://localhost:5173/#/?c=Der+Klassiker|Bayern+München|vs+Borussia+Dortmund|Final+Score.FCB,BVB.1.1234..
```

### Style Variations
**Style 1 (Red/White):**
```
http://localhost:5173/#/?c=Bayern|vs+BVB.FCB,BVB.1.12..
```

**Style 2 (White/Red):**
```
http://localhost:5173/#/?c=Bayern|vs+BVB.FCB,BVB.2.12..
```

**Style 3 (Green/White):**
```
http://localhost:5173/#/?c=Bayern|vs+BVB.FCB,BVB.3.12..
```

**Style 4 (White/Green):**
```
http://localhost:5173/#/?c=Bayern|vs+BVB.FCB,BVB.4.12..
```

### Highlighting Variations
**Highlight line 1:**
```
http://localhost:5173/#/?c=Bayern|vs+BVB.FCB,BVB.1.12+1..
```

**Highlight line 2:**
```
http://localhost:5173/#/?c=Bayern|vs+BVB.FCB,BVB.1.12+2..
```

**Show lines 1,3,4 with highlight on 3:**
```
http://localhost:5173/#/?c=Der+Klassiker|Match|vs+Result|Final.FCB,BVB.1.134+3..
```

### Team Logo Variations
**Bundesliga teams:**
```
http://localhost:5173/#/?c=Bayern|vs+Dortmund.FCB,BVB.1.12..
http://localhost:5173/#/?c=Leverkusen|vs+Leipzig.B04,RBL.1.12..
http://localhost:5173/#/?c=Frankfurt|vs+Bremen.SGE,SVW.1.12..
```

**Single team:**
```
http://localhost:5173/#/?c=Bayern+News.FCB,.1.1..
```

**No teams:**
```
http://localhost:5173/#/?c=Bundesliga+News.,.1.1..
```

### Image Positioning
**Centered (default):**
```
http://localhost:5173/#/?c=Match+Day.FCB,.1.1.0,0,1.0
```

**Zoomed in:**
```
http://localhost:5173/#/?c=Close+Up.FCB,.1.1.0,0,1.5
```

**Zoomed out:**
```
http://localhost:5173/#/?c=Wide+View.FCB,.1.1.0,0,0.8
```

**Shifted left:**
```
http://localhost:5173/#/?c=Left+Focus.FCB,.1.1.-30,0,1.2
```

**Shifted right:**
```
http://localhost:5173/#/?c=Right+Focus.FCB,.1.1.40,0,1.2
```

**Shifted up:**
```
http://localhost:5173/#/?c=Top+Focus.FCB,.1.1.0,-20,1.1
```

**Shifted down:**
```
http://localhost:5173/#/?c=Bottom+Focus.FCB,.1.1.0,30,1.1
```

### Complex Combinations
**Full featured example:**
```
http://localhost:5173/#/?c=Der+Klassiker|Bayern+München|vs+Borussia+Dortmund|Final+Score.FCB,BVB.1.1234+2.25,-10,1.3
```

**Minimal example:**
```
http://localhost:5173/#/?c=News.,.1.1..
```

**Ultra-short:**
```
http://localhost:5173/#/?c=Bayern|vs+BVB||.FCB,BVB.1.12+1..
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