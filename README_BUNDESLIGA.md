# 🇩🇪 Teaserfly React - Bundesliga Enhanced

Enhanced teaserfly-react with **Bundesliga-specific features** including custom color schemes, team logos, and Bild Play emoji support.

## 🚀 Quick Start

```bash
cd "/Users/folco.masi/Library/CloudStorage/OneDrive-AxelSpringerSE/Documents/GIT/teaserfly-react"
npm run dev
```

Open: **http://localhost:5174**

## 🆕 New Bundesliga Features

### **4 Bundesliga Color Schemes**
- **Variant 1**: White text on green background (`#FFFFFF` on `#0B9D5E`)
- **Variant 2**: Green text on white background (`#0B9D5E` on `#FFFFFF`) 
- **Variant 3**: White text on red background (`#FFFFFF` on `#DD0000`)
- **Variant 4**: Red text on white background (`#DD0000` on `#FFFFFF`)

### **6 Team Logos**
- **Original**: `fcb` (FC Bayern), `bvb` (Borussia Dortmund)
- **New**: `bay` (Bayern), `dor` (Dortmund), `lev` (Leverkusen), `lei` (Leipzig)

### **26 Bild Play Emojis**
Custom emotion emojis like `1Freude` (joy), `11HurraParty` (party), `24Wuetend` (angry), etc.

## 📝 URL Examples

### **Existing Format (Compatible)**
```
http://localhost:5174/#?h=Kane%20mit%20Doppelpack&l2=Neuer%20Rekord&t1=bay&t2=dor&s=v3&show=12&hi=1
```

### **Compact Format (Also Works)**  
```
http://localhost:5174/#?c=Kane%20mit%20Doppelpack|Neuer%20Rekord.bay,dor.3.12+1
```

## 🎨 Style Variants

Use `s=v1`, `s=v2`, `s=v3`, or `s=v4` for different Bundesliga color schemes:

- **Green Scheme**: `s=v1` or `s=v2` 
- **Red Scheme**: `s=v3` or `s=v4`

## ⚽ Team Logo Examples

### **Bayern vs Dortmund (Classic)**
```
http://localhost:5174/#?h=Der%20Klassiker&t1=bay&t2=dor&s=v1&show=1
```

### **Leipzig vs Leverkusen**  
```
http://localhost:5174/#?h=Spitzenspiel&l2=Heute%2020:30&t1=lei&t2=lev&s=v3&show=12&hi=2
```

### **Multi-line with Highlight**
```
http://localhost:5174/#?h=Bundesliga&l2=Spieltag%2015&l3=Samstag&l4=15:30%20Uhr&t1=bay&t2=bvb&s=v4&show=1234&hi=3
```

## 🎯 Features

### **Enhanced Layouts**
1. **Standard Layout**: Original teaserfly design + Bundesliga colors
2. **Special/Blur Layout**: Blurred background with Bundesliga color overlays  
3. **Bundesliga Enhanced**: New layouts with proper team logo positioning

### **Image Controls**
- Position: URL params for X/Y offset
- Zoom: Scale control
- Transform: Combined positioning and scaling

### **Text Controls** 
- Multiple headlines (up to 4 lines)
- Highlight specific lines with background colors
- Bundesliga-themed typography and spacing

## 🔧 Technical Details

### **Dependencies Added**
- `zod` (^4.1.5) - Query parameter validation
- `clsx` (^2.1.1) - Conditional CSS classes

### **New Files**
- `src/components/BundesligaEnhanced.tsx` - Main Bundesliga component
- `src/assets/teams.json` - Team logo mappings
- `src/assets/emojis.json` - Bild Play emoji mappings  
- `public/logos/bundesliga/` - SVG team logos
- `public/emojis/bild-play/` - 26 PNG emoji files

### **Compatibility**
- ✅ Backward compatible with existing URLs
- ✅ Works with existing query parameter system
- ✅ Maintains original layouts while adding enhanced versions

## 🏟️ Ready-to-Use URLs

Copy these URLs and paste after starting `npm run dev`:

### **Simple Bundesliga Match**
```
http://localhost:5174/#?h=FC%20Bayern%20vs%20BVB&t1=bay&t2=dor&s=v1&show=1
```

### **Full Match Info**
```
http://localhost:5174/#?h=Der%20Klassiker&l2=Allianz%20Arena&l3=Samstag%2018:30&l4=Sky%20Sport&t1=bay&t2=dor&s=v3&show=1234&hi=1
```

### **Leipzig Season Highlight**
```
http://localhost:5174/#?h=RB%20Leipzig&l2=Ungeschlagen&l3=15%20Spiele&t1=lei&s=v2&show=123&hi=2
```

The enhanced Bundesliga features are now available alongside the existing teaserfly functionality! 🎉