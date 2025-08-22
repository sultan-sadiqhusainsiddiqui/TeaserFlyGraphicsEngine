# Teaserfly React - Bundesliga Highlight Generator
## Dokumentation / Documentation

---

## 🇩🇪 DEUTSCHE DOKUMENTATION

### Überblick

Teaserfly React ist ein dynamischer Thumbnail-Generator für Bundesliga-Fußball-Highlights. Das System erstellt professionell aussehende Thumbnails mit anpassbaren Textzeilen, Vereinslogos, Farbschemata und Layout-Optionen durch URL-Query-Parameter.

### Architektur

#### Komponenten-Struktur

```
src/
├── components/
│   ├── Header.tsx     # Hauptinhalt-Komponente (Logos, Textzeilen)
│   └── Logos.tsx      # Vereinslogo-Handler mit Fallback-Logik
├── hooks/
│   └── useQueryParams.ts  # URL-Parameter-Parsing und State-Management
├── App.tsx            # Haupt-App mit Layout-Rendering
├── main.tsx           # React-App-Einstiegspunkt
└── style.css          # Globale Styles und Layout-Definitionen
```

#### Warum diese Architektur funktioniert

1. **Trennung der Verantwortlichkeiten**: Jede Komponente hat eine einzige Aufgabe
2. **Wiederverwendbarkeit**: Komponenten können in verschiedenen Layouts verwendet werden
3. **State-Management**: Zentralisiertes URL-Parameter-Parsing mit reaktiven Updates
4. **Performance**: Memoized-Komponenten verhindern unnötige Re-Renders

### Kernfunktionen

#### 1. Dynamische Textzeilen mit Zeilenumbrüchen

**Funktionsweise:**
```typescript
// URL: ?headline=Zeile1%0AZeile2%0AZeile3%0AZeile4
const lines = headline ? headline.split('\n').filter(line => line.trim() !== '') : [];
// Nur explizit bereitgestellte Zeilen werden angezeigt - keine Fallbacks
if (highlights.hl1 && lines[0]) { /* Zeile rendern */ }
```

**Warum dieser Ansatz:**
- **Einzelner Parameter**: Saubere URLs mit einem `headline`-Parameter statt 4 separaten
- **URL-Codierung**: `%0A` ist das URL-codierte Zeilenwechsel-Zeichen (`\n`)
- **Browser-Kompatibilität**: URLSearchParams dekodiert `%0A` automatisch zu `\n`
- **Nur explizite Inhalte**: Keine Standard-Fallback-Texte - nur bereitgestellte Zeilen werden angezeigt

**Beispiel:**
```
?headline=Bundesliga+Highlights%0ABayern+gegen+Dortmund%0ASamstag+15%3A30+Uhr%0ATore+%26+Action
```
Ergebnis:
- Zeile 1: "Bundesliga Highlights"
- Zeile 2: "Bayern gegen Dortmund"
- Zeile 3: "Samstag 15:30 Uhr"
- Zeile 4: "Tore & Action"

#### 2. Intelligentes Logo-System

**Dual-Logo-Unterstützung:**
```typescript
// Sowohl externe URLs als auch lokale Dateien unterstützt
team1=https://upload.wikimedia.org/...  // Externe URL
team2=buli-logo_BVB.svg                // Lokale Datei aus /bull/ Ordner
```

**Fallback-Logik:**
1. **Externe URLs**: Direktes Laden von der angegebenen URL
2. **Lokale Dateien**: Automatische Pfad-Auflösung zu `/bull/dateiname.svg`
3. **Fehlerbehandlung**: Graceful Fallback zu Standard-Logos bei Ladefehlern
4. **Intelligente Anzeige**: Zweites Logo wird angezeigt, wenn ein Logo bereitgestellt wird

#### 3. Layout-System

**Zwei Layout-Varianten:**

##### Standard-Layout
```typescript
<div className="thumbnail standard-layout">
  <img src="background.webp" className="background-img" />
  <Header /> // Enthält Logos + Textzeilen
</div>
```

##### Spezielles Layout
```typescript
<div className="thumbnail special-layout">
  <img src="background.webp" className="background-img blurred" />
  <div className="special-inner">
    <div className="header">// Nur Logos + Play-Button</div>
    <div className="image-frame">// Zentrales Bild</div>
    <div className="footer">// Textzeilen am unteren Rand</div>
  </div>
</div>
```

#### 4. Farbschema-System

**Vier Style-Varianten:**
```css
.HL-Color-1 .HL-Line { color: var(--BULI-White); background: var(--BULI-Red); }
.HL-Color-2 .HL-Line { color: var(--BULI-Red); background: var(--BULI-White); }
.HL-Color-3 .HL-Line { color: var(--BULI-White); background: var(--BULI-Green); }
.HL-Color-4 .HL-Line { color: var(--BULI-Green); background: var(--BULI-White); }
```

**Warum dieses System:**
- **Marken-Konsistenz**: Verwendet offizielle Bundesliga-Farben
- **Barrierefreiheit**: Hohe Kontrast-Kombinationen
- **Flexibilität**: 4 Varianten decken verschiedene Design-Bedürfnisse ab
- **Visuelle Hierarchie**: Highlight-System lenkt Aufmerksamkeit auf bestimmte Zeilen

### URL-Parameter-Referenz

#### Erforderliche Parameter
- `hl1`, `hl2`, `hl3`, `hl4`: Boolean-Flags zum Ein-/Ausblenden jeder Zeile
  - Werte: `true` oder `false`
  - Beispiel: `hl1=true&hl2=true&hl3=false&hl4=true`

#### Optionale Parameter
- `headline`: Textinhalt mit Zeilenumbrüchen (`%0A`)
  - Format: `Zeile1%0AZeile2%0AZeile3%0AZeile4`
  - Codierung: URL-codierter Text mit `%0A` für Zeilenumbrüche

- `team1`, `team2`: Vereinslogo-URLs oder Dateinamen
  - Extern: `https://example.com/logo.svg`
  - Lokal: `buli-logo_BVB.svg` (löst automatisch zu `/bull/buli-logo_BVB.svg` auf)

- `style`: Farbschema-Variante
  - Werte: `variant1`, `variant2`, `variant3`, `variant4`
  - Standard: `variant1`

- `highlight`: Welche Zeile mit invertierten Farben hervorgehoben werden soll
  - Werte: `1`, `2`, `3`, `4`
  - Beispiel: `highlight=2` hebt die zweite Zeile hervor

### Vollständige Beispiel-URLs

#### Basis-Beispiel
```
http://localhost:5174/#/?headline=Spieltag+5%0ABayern+gegen+BVB%0ASamstag+15Uhr%0AHighlights&hl1=true&hl2=true&hl3=true&hl4=true&style=variant1
```

#### Erweiteres Beispiel mit Logos und Hervorhebung
```
http://localhost:5174/#/?headline=Bundesliga+Highlights%0ABayern+gegen+Dortmund%0ASamstag+15%3A30+Uhr%0ATore+%26+Action&team1=https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg&team2=buli-logo_BVB.svg&hl1=true&hl2=true&hl3=true&hl4=true&highlight=2&style=variant3
```

### Entwicklungskommandos

```bash
# Entwicklungsserver starten
npm run dev

# Für Produktion bauen
npm run build

# Linting ausführen
npm run lint

# Produktions-Build anzeigen
npm run preview
```

---

## 🇺🇸 ENGLISH DOCUMENTATION

### Overview

Teaserfly React is a dynamic thumbnail generator for Bundesliga football highlights. It creates professional-looking thumbnails with customizable text lines, team logos, color schemes, and layout options through URL query parameters.

### Architecture

#### Component Structure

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

#### Why This Architecture Works

1. **Separation of Concerns**: Each component has a single responsibility
2. **Reusability**: Components can be used across different layouts
3. **State Management**: Centralized URL parameter parsing with reactive updates
4. **Performance**: Memoized components prevent unnecessary re-renders

### Core Features

#### 1. Dynamic Text Lines with Line Breaks

**How It Works:**
```typescript
// URL: ?headline=Line1%0ALine2%0ALine3%0ALine4
const lines = headline ? headline.split('\n').filter(line => line.trim() !== '') : [];
// Only explicitly provided lines are shown - no fallbacks
if (highlights.hl1 && lines[0]) { /* render line */ }
```

**Why This Approach:**
- **Single Parameter**: Clean URLs with one `headline` parameter instead of 4 separate ones
- **URL Encoding**: `%0A` is the URL-encoded newline character (`\n`)
- **Browser Compatibility**: URLSearchParams automatically decodes `%0A` to `\n`
- **Explicit Content Only**: No default fallback text - only provided lines are displayed

**Example:**
```
?headline=Bundesliga+Highlights%0ABayern+vs+Dortmund%0ASaturday+3%3A00+PM%0AGoals+%26+Action
```
Results in:
- Line 1: "Bundesliga Highlights"
- Line 2: "Bayern vs Dortmund" 
- Line 3: "Saturday 3:00 PM"
- Line 4: "Goals & Action"

#### 2. Smart Logo System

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

#### 3. Layout System

**Two Layout Variants:**

##### Standard Layout
```typescript
<div className="thumbnail standard-layout">
  <img src="background.webp" className="background-img" />
  <Header /> // Contains logos + text lines
</div>
```

##### Special Layout  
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

#### 4. Color Scheme System

**Four Style Variants:**
```css
.HL-Color-1 .HL-Line { color: var(--BULI-White); background: var(--BULI-Red); }
.HL-Color-2 .HL-Line { color: var(--BULI-Red); background: var(--BULI-White); }
.HL-Color-3 .HL-Line { color: var(--BULI-White); background: var(--BULI-Green); }
.HL-Color-4 .HL-Line { color: var(--BULI-Green); background: var(--BULI-White); }
```

**Why This System:**
- **Brand Consistency**: Uses official Bundesliga colors
- **Accessibility**: High contrast combinations
- **Flexibility**: 4 variants cover different design needs
- **Visual Hierarchy**: Highlight system draws attention to specific lines

### URL Parameter Reference

#### Required Parameters
- `hl1`, `hl2`, `hl3`, `hl4`: Boolean flags to show/hide each line
  - Values: `true` or `false`
  - Example: `hl1=true&hl2=true&hl3=false&hl4=true`

#### Optional Parameters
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

### Complete Example URLs

#### Basic Example
```
http://localhost:5174/#/?headline=Match+Day+5%0ABayern+vs+BVB%0ASaturday+3PM%0AHighlights&hl1=true&hl2=true&hl3=true&hl4=true&style=variant1
```

#### Advanced Example with Logos and Highlighting
```
http://localhost:5174/#/?headline=Bundesliga+Highlights%0ABayern+vs+Dortmund%0ASaturday+3%3A00+PM%0AGoals+%26+Action&team1=https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg&team2=buli-logo_BVB.svg&hl1=true&hl2=true&hl3=true&hl4=true&highlight=2&style=variant3
```

### Development Commands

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

---

## 🔧 TECHNISCHE DETAILS / TECHNICAL DETAILS

### System-Architektur / System Architecture

#### Reaktives State-Management / Reactive State Management

**Deutsch:** Das `useQueryParams`-Hook überwacht URL-Änderungen und aktualisiert automatisch alle Komponenten:

**English:** The `useQueryParams` hook monitors URL changes and automatically updates all components:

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
    // Parameter parsen und getyptes Objekt zurückgeben
    // Parse parameters and return typed object
  }, [currentHash]);
};
```

#### Performance-Optimierungen / Performance Optimizations

**Deutsch:** Das System nutzt mehrere Optimierungen für beste Performance:

**English:** The system uses several optimizations for best performance:

1. **Memoization / Memoization**:
```typescript
// Verhindert unnötige Re-Renders / Prevents unnecessary re-renders
const highlightLines = useMemo(() => {
  // Teure JSX-Erstellung / Expensive JSX creation
}, [highlights, lines, highlightLine, colorClass]);
```

2. **Komponenten-Memoization / Component Memoization**:
```typescript
export const Header: React.FC<HeaderProps> = React.memo(({ ... }) => {
  // Komponente rendert nur neu wenn sich Props tatsächlich ändern
  // Component only re-renders when props actually change
});
```

### Fehlerbehandlung / Error Handling

**Deutsch:** Das System behandelt verschiedene Fehlerfälle graceful:

**English:** The system handles various error cases gracefully:

1. **Logo-Ladefehler / Logo Loading Errors**:
   - Automatischer Fallback zu Standard-Logos / Automatic fallback to default logos
   - Error-State-Tracking verhindert Endlosschleifen / Error state tracking prevents infinite loops

2. **URL-Parameter-Validierung / URL Parameter Validation**:
   - Typ-Prüfung mit Standard-Fallbacks / Type checking with default fallbacks
   - Ungültige Werte fallen auf sichere Optionen zurück / Invalid values default to safe options

### Browser-Kompatibilität / Browser Compatibility

- **Moderne Browser / Modern Browsers**: Vollständige Unterstützung / Full support (Chrome 80+, Firefox 75+, Safari 13+)
- **URLSearchParams**: Native Unterstützung für Parameter-Parsing / Native support for parameter parsing
- **CSS Custom Properties**: Für dynamisches Theming / For dynamic theming
- **ES2020 Features**: Arrow functions, optional chaining, nullish coalescing

### Deployment-Überlegungen / Deployment Considerations

**Deutsch:**
1. **Statische Assets**: Stelle sicher, dass der `/bull/`-Ordner in der Produktion zugänglich ist
2. **Routing**: HashRouter funktioniert mit statischem Hosting (GitHub Pages, Netlify)
3. **Base URL**: Konfiguriere Vite-Base-Pfad für Unterverzeichnis-Deployment
4. **Bild-Optimierung**: Erwäge WebP-Format für bessere Performance

**English:**
1. **Static Assets**: Ensure `/bull/` folder is accessible in production
2. **Routing**: HashRouter works with static hosting (GitHub Pages, Netlify)
3. **Base URL**: Configure Vite base path for subdirectory deployment
4. **Image Optimization**: Consider WebP format for better performance

---

## 📋 SCHNELLREFERENZ / QUICK REFERENCE

### URL-Parameter Übersicht / URL Parameters Overview

| Parameter | Typ/Type | Beschreibung/Description | Beispiel/Example |
|-----------|----------|-------------------------|------------------|
| `headline` | string | Text mit Zeilenwechseln/Text with line breaks | `Line1%0ALine2%0ALine3%0ALine4` |
| `team1` | string | Erstes Team-Logo/First team logo | `https://...` oder/or `logo.svg` |
| `team2` | string | Zweites Team-Logo/Second team logo | `https://...` oder/or `logo.svg` |
| `style` | string | Farbschema/Color scheme | `variant1`, `variant2`, `variant3`, `variant4` |
| `hl1-hl4` | boolean | Zeile anzeigen/Show line | `true`, `false` |
| `highlight` | number | Zeile hervorheben/Highlight line | `1`, `2`, `3`, `4` |

### Farbschemata / Color Schemes

| Variante/Variant | Beschreibung/Description | Farben/Colors |
|------------------|--------------------------|---------------|
| `variant1` | Weiß auf Rot/White on Red | Text: Weiß/White, BG: Rot/Red |
| `variant2` | Rot auf Weiß/Red on White | Text: Rot/Red, BG: Weiß/White |
| `variant3` | Weiß auf Grün/White on Green | Text: Weiß/White, BG: Grün/Green |
| `variant4` | Grün auf Weiß/Green on White | Text: Grün/Green, BG: Weiß/White |

---

**Deutsch:** Dieses System bietet eine robuste, flexible und wartbare Lösung für die Generierung dynamischer Bundesliga-Highlight-Thumbnails mit professioneller Qualität und umfangreichen Anpassungsoptionen.

**English:** This system provides a robust, flexible, and maintainable solution for generating dynamic Bundesliga highlight thumbnails with professional quality and extensive customization options.