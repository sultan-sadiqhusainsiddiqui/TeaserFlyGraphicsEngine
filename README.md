# Teaserfly React - Dynamic Template System

A modern React-based template generator for creating dynamic teasers and thumbnails with support for Bundesliga team logos and Bild Play emojis.

## 🚀 Features

### Template Families
- **Bundesliga Templates**: Display team logos with 4 color variants (v1-v4)
  - BundesligaEnhanced: Standard layout
  - BundesligaSpecial: Special layout with blurred background
- **Bild Play Templates**: Display emojis with 7 color variants (variant1-variant7)
  - BildPlayEnhanced: Emoji-based layout

### Technical Features
- ⚡ **Modern Stack**: React 18, TypeScript 5, Vite 4
- 🎨 **Dynamic Theming**: 11 total color variants across template families
- 🏈 **Asset Management**: 36 Bundesliga team logos + 26 Bild Play emojis
- 🔄 **Smart URL Routing**: Hash-based parameter system with backward compatibility
- 📱 **Responsive Design**: 193x344px standard dimensions with flexible layouts
- 🛡️ **Error Handling**: Automatic fallbacks for missing assets
- 🎯 **Performance**: React.memo optimization and efficient re-rendering

## 🏁 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
git clone <repository-url>
cd teaserfly-react
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the application.

## 📖 URL Parameter System

### Bundesliga Templates
```
# Standard layout
http://localhost:5173/#?h=Der+Klassiker&l2=FC+Bayern&l3=vs+BVB&t1=FCB&t2=BVB&s=v1&show=123

# Special layout with blur
http://localhost:5173/#?h=Der+Klassiker&l2=FC+Bayern&l3=vs+BVB&t1=FCB&t2=BVB&s=v1&show=123&layout=special
```

### Bild Play Templates
```
http://localhost:5173/#?h=So+lustig&l2=Das+ist&l3=witzig&emj=freude&s=variant1&show=123
```

### Parameter Reference

| Parameter | Description | Example Values |
|-----------|-------------|----------------|
| `h` | Main headline | `h=Breaking+News` |
| `l2`, `l3`, `l4` | Additional text lines | `l2=Subtitle&l3=More+text` |
| `t1`, `t2` | Team codes (Bundesliga) | `t1=FCB&t2=BVB` |
| `emj` | Emoji key (Bild Play) | `emj=freude` |
| `s` | Style variant | `s=v1` or `s=variant1` |
| `show` | Visible lines | `show=123` (shows lines 1,2,3) |
| `layout` | Layout variant | `layout=special` |

## 🎨 Available Assets

### Bundesliga Team Logos (36 teams)
**1. Bundesliga**: FCB, BVB, RBL, SGE, SCF, HSV, M05, SVW, B04, BMG, VFB, FCA, STP, TSG, FCH, KOE, FCU, WOB

**2. Bundesliga**: H96, S04, ELV, KSC, DSC, SVD, PRM, EBS, FCK, SGF, SCP, F95, SGD, KSV, FCM, BOC, BSC, FCN

### Bild Play Emojis (26 emotions)
**Positive**: freude, solustig, ideegutzuwissen, hurraparty, wowsoschoen, lecker

**Love/Cute**: liebe, awwhachja, awwhachjatwo, geruehrt

**Thinking**: gruebeln, gruebelntwo, achso, echtjetzt

**Playful**: zwinkern, zwinkerntwo, verruecktalbern, psstgeheim

**Shy/Awkward**: peinlich, peinlichtwo, unangenehm

**Negative**: oopsoje, ekeligschwindelig, sotraurig, wuetend, wuetendtwo

## 🏗️ Project Structure

```
teaserfly-react/
├── .github/                      # GitHub automation & templates
│   ├── workflows/               # CI/CD pipeline definitions  
│   └── ISSUE_TEMPLATE/          # Bug reports, feature requests
├── src/                         # Application source code
│   ├── components/              # React template components
│   │   ├── BundesligaEnhanced.tsx    # Standard Bundesliga layout
│   │   ├── BundesligaSpecial.tsx     # Special Bundesliga layout  
│   │   ├── BildPlayEnhanced.tsx      # Bild Play emoji layout
│   │   ├── Logos.tsx                 # Team logo component
│   │   └── Emojis.tsx                # Emoji component
│   ├── hooks/                   # Custom React hooks
│   │   ├── useQueryParams.ts         # URL parameter parsing
│   │   └── useHighlightLines.tsx     # Text rendering logic
│   ├── style.css                # Global styles & color definitions
│   └── App.tsx                  # Main application router
├── public/                      # Static assets (⚠️ CRITICAL STRUCTURE)
│   ├── bundesliga/              # Team logo assets (SVG only)
│   ├── emojis/bild-play/       # Emoji assets (PNG only)
│   ├── img/                    # Background images and icons
│   └── fonts/                  # Custom fonts (Gotham Condensed Bold)
├── SYSTEM_CONFIG.md             # 🚨 CRITICAL: System configuration docs
├── CONTRIBUTING.md              # Development guidelines
└── dist/                       # Production build (auto-generated)
```

> ⚠️ **IMPORTANT**: See [SYSTEM_CONFIG.md](SYSTEM_CONFIG.md) for critical system architecture, naming conventions, and configuration details that ensure future compatibility.

## 🛠️ Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Adding New Assets

#### New Team Logo
1. Add SVG file to `public/bundesliga/TEAMCODE.svg`
2. Use lowercase team code as filename
3. Logo will be automatically available via URL parameters

#### New Emoji
1. Add PNG file to `public/emojis/bild-play/emojiname.png`
2. Use descriptive lowercase name without numbers
3. Emoji will be automatically available via URL parameters

## 🎯 Template System Architecture

### Component Hierarchy
```
App
├── BundesligaEnhanced (conditional)
│   ├── Logos (team1, team2)
│   └── HighlightLines (text rendering)
├── BundesligaSpecial (conditional)
│   ├── Logos (team1, team2)
│   └── HighlightLines (text rendering)
└── BildPlayEnhanced (conditional)
    ├── Emojis (emoji selection)
    └── HighlightLines (text rendering)
```

### Color System
- **Bundesliga**: 4 variants (Red/White, White/Red, Green/White, White/Green)
- **Bild Play**: 7 variants (Orange, Purple, Dark Red, Green, Blue, White, Black)
- **CSS Classes**: `HL-Color-1` through `HL-Color-4`, `BILD-Color-1` through `BILD-Color-7`

## 📈 Performance Optimizations

- **React.memo**: Prevents unnecessary re-renders
- **useMemo**: Caches expensive calculations
- **Efficient Asset Loading**: Automatic fallbacks and error handling
- **Bundle Optimization**: Tree-shaking and code splitting ready

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📋 Future Roadmap

- [ ] Premier League template family
- [ ] La Liga template family  
- [ ] Responsive dimensions (mobile/tablet support)
- [ ] Template preview gallery
- [ ] Asset management interface
- [ ] Real-time template editor
- [ ] Export functionality (PNG/JPG)

> 📖 **For Developers**: Before implementing new features, consult [SYSTEM_CONFIG.md](SYSTEM_CONFIG.md) for architecture standards, naming conventions, and compatibility requirements.

## 🐛 Known Issues

- Asset paths are hardcoded to specific directory structure
- Limited to 193x344px dimensions
- No mobile responsive layouts yet

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Bundesliga for team logo assets
- Bild Play for emoji assets
- React team for the excellent framework
- Vite for the blazing fast development experience

---

**Built with ❤️ for dynamic content creation**