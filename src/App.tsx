import React from 'react';
import { BundesligaEnhanced } from './components/BundesligaEnhanced';
import { BundesligaSpecial } from './components/BundesligaSpecial';
import { BildPlayEnhanced } from './components/BildPlayEnhanced';
import { useQueryParams } from './hooks/useQueryParams';
import './style.css';

/**
 * Main application component for the Teaserfly React template system.
 * 
 * This application renders three distinct templates side by side:
 * - Bundesliga Enhanced (left): Standard layout with team logos and 4 color variants (v1-v4)
 * - Bundesliga Special (middle): Special layout with blurred background and central image
 * - Bild Play Enhanced (right): Display emojis with 7 color variants (variant1-variant7)
 * 
 * URL Parameters:
 * - Team logos: t1=TEAMCODE&t2=TEAMCODE (e.g., t1=FCB&t2=BVB)
 * - Emojis: emj=EMOJINAME (e.g., emj=freude)
 * - Style: s=VARIANT (e.g., s=v1 or s=variant1)
 * - Headlines: h=HEADLINE&l2=LINE2&l3=LINE3&l4=LINE4
 * - Display: show=123 (which lines to show)
 * 
 * @example
 * // Bundesliga example:
 * http://localhost:5173/#?h=Der+Klassiker&l2=FC+Bayern&l3=vs+BVB&t1=FCB&t2=BVB&s=v1&show=123
 * 
 * // Bild Play example:
 * http://localhost:5173/#?h=So+lustig&l2=Das+ist&l3=witzig&emj=freude&s=variant1&show=123
 */
const App: React.FC = () => {
  const queryParams = useQueryParams();
  
  // Determine which template to render based on URL parameters
  const showBundesliga = !!(queryParams.team1 || queryParams.team2);
  const showBildPlay = !!queryParams.emoji;
  
  // Default: show both templates when no specific parameters are provided
  const shouldShowBoth = !showBundesliga && !showBildPlay;
  
  return (
    <div className="layout-wrapper">
      {(shouldShowBoth || showBundesliga) && (
        <BundesligaEnhanced params={queryParams} backgroundImageUrl="/img/background.webp" />
      )}
      {(shouldShowBoth || showBundesliga) && (
        <BundesligaSpecial params={queryParams} backgroundImageUrl="/img/background.webp" foregroundImageUrl="/img/background.webp" />
      )}
      {(shouldShowBoth || showBildPlay) && (
        <BildPlayEnhanced params={queryParams} backgroundImageUrl="/img/background.webp" />
      )}
    </div>
  );
};

export default App;