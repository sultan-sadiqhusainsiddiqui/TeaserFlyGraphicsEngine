import React, { useMemo } from 'react';
import { Header } from './components/Header';
import { Logos } from './components/Logos';
import { useQueryParams } from './hooks/useQueryParams';
import './style.css';

/**
 * Main App component - renders the complete Bundesliga highlight layout
 * 
 * Features:
 * - Two layout variants: standard and special (with blurred background)
 * - Dynamic content based on URL query parameters
 * - Team logos with external URL support and local fallbacks
 * - Configurable highlight lines with different color schemes
 * - Responsive to URL changes without page refresh (HashRouter compatible)
 * 
 * Query Parameter Examples:
 * - ?headline=Matchday+5 - Sets headline text
 * - ?team1=https://example.com/logo.svg - External logo URL  
 * - ?team2=buli-logo_BVB.svg - Local logo filename
 * - ?style=variant2 - Color scheme (variant1-4)
 * - ?hl1=true&hl3=true - Enable specific highlight lines
 */
const App: React.FC = () => {
  // Parse all query parameters using our custom hook
  // This automatically updates when URL changes (reactive)
  const { lines, team1, team2, style, hl1, hl2, hl3, hl4, highlight } = useQueryParams();
  
  // Memoize highlights object to prevent unnecessary re-renders in Header component
  const highlights = useMemo(() => ({ hl1, hl2, hl3, hl4 }), [hl1, hl2, hl3, hl4]);
  
  return (
    <div className="layout-wrapper">
      
      {/* STANDARD LAYOUT - Simple overlay design */}
      <div className="thumbnail standard-layout">
        {/* Background image - covers entire thumbnail */}
        <img src="/img/background.webp" alt="Background" className="background-img" />
        
        {/* Header component contains logos, play button, and highlight lines */}
        <Header
          lines={lines}                // Parsed lines array
          team1Url={team1}             // First team logo (external URL or filename)
          team2Url={team2}             // Second team logo (external URL or filename)  
          styleVariant={style}         // Color scheme variant (variant1-4)
          highlights={highlights} // Which highlight lines to show
          highlightLine={highlight}    // Which line to highlight with inverted colors
        />
      </div>
      
      {/* SPECIAL LAYOUT - Complex design with image frame and blurred background */}
      <div className="thumbnail special-layout">
        {/* Blurred background image - creates depth effect */}
        <img src="/img/background.webp" alt="Background" className="background-img blurred" />
        
        {/* Special inner container - required for proper layout structure */}
        <div className="special-inner">
          {/* Header section - contains team logos and play button only */}
          <div className="header">
            <Logos team1Url={team1} team2Url={team2} />
            <img src="/img/BILD_playbutton.svg" className="play-button" alt="Play" />
          </div>
          
          {/* Image frame - displays foreground image in center area */}
          <div className="image-frame">
            <img src="/img/background.webp" alt="Image" className="foreground-img" />
          </div>
          
          {/* Footer section - highlight lines at bottom */}
          {(hl1 || hl2 || hl3 || hl4) && (
            <div className="footer">
              <div className={`HL-Wrapper ${style === 'variant1' ? 'HL-Color-1' : style === 'variant2' ? 'HL-Color-2' : style === 'variant3' ? 'HL-Color-3' : 'HL-Color-4'}`}>
                {hl1 && lines[0] && (
                  <div className={`HL-Line HL-Line-1${highlight === 1 ? ' HL-Highlight' : ''}`}>
                    {lines[0]}
                  </div>
                )}
                {hl2 && lines[1] && (
                  <div className={`HL-Line HL-Line-2${highlight === 2 ? ' HL-Highlight' : ''}`}>
                    {lines[1]}
                  </div>
                )}
                {hl3 && lines[2] && (
                  <div className={`HL-Line HL-Line-3${highlight === 3 ? ' HL-Highlight' : ''}`}>
                    {lines[2]}
                  </div>
                )}
                {hl4 && lines[3] && (
                  <div className={`HL-Line HL-Line-4${highlight === 4 ? ' HL-Highlight' : ''}`}>
                    {lines[3]}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      
    </div>
  );
};

export default App;