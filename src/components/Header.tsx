import React, { useMemo } from 'react';
import { Logos } from './Logos';

/**
 * Props interface for Header component
 * Defines all the data needed to render the header section
 */
interface HeaderProps {
  lines: string[]; // Parsed lines array (4 elements)
  team1Url?: string; // Optional URL for first team logo  
  team2Url?: string; // Optional URL for second team logo
  styleVariant: 'variant1' | 'variant2' | 'variant3' | 'variant4'; // Color scheme variant
  highlights: {
    hl1: boolean; // Whether to show highlight line 1
    hl2: boolean; // Whether to show highlight line 2  
    hl3: boolean; // Whether to show highlight line 3
    hl4: boolean; // Whether to show highlight line 4
  };
  highlightLine?: number; // Which line to highlight with inverted colors (1-4)
}

/**
 * Header component that displays logos, play button, and highlight lines
 * This is the main content area that appears on both layout variants
 * Performance optimized with React.memo and useMemo
 */
export const Header: React.FC<HeaderProps> = React.memo(({ 
  lines,
  team1Url, 
  team2Url, 
  styleVariant,
  highlights,
  highlightLine 
}) => {
  
  /**
   * Memoized color class calculation to avoid repeated switch operations
   * Only recalculates when styleVariant changes
   */
  const colorClass = useMemo(() => {
    switch (styleVariant) {
      case 'variant1': return 'HL-Color-1'; // White text on red background
      case 'variant2': return 'HL-Color-2'; // Red text on white background  
      case 'variant3': return 'HL-Color-3'; // White text on green background
      case 'variant4': return 'HL-Color-4'; // Green text on white background
      default: return 'HL-Color-1';
    }
  }, [styleVariant]);

  /**
   * Memoized highlight lines rendering - only recalculates when dependencies change
   * Optimized to prevent unnecessary re-renders and array recreation
   */
  const highlightLines = useMemo(() => {
    const lineElements: JSX.Element[] = [];
    
    // Check if any highlights are enabled - if not, return null
    const hasHighlights = highlights.hl1 || highlights.hl2 || highlights.hl3 || highlights.hl4;
    if (!hasHighlights) return null;
    
    // Render Line 1 if enabled AND line exists in array
    if (highlights.hl1 && lines[0]) {
      lineElements.push(
        <div key="hl1" className={`HL-Line HL-Line-1${highlightLine === 1 ? ' HL-Highlight' : ''}`}>
          {lines[0]}
        </div>
      );
    }
    
    // Render Line 2 if enabled AND line exists in array  
    if (highlights.hl2 && lines[1]) {
      lineElements.push(
        <div key="hl2" className={`HL-Line HL-Line-2${highlightLine === 2 ? ' HL-Highlight' : ''}`}>
          {lines[1]}
        </div>
      );
    }
    
    // Render Line 3 if enabled AND line exists in array
    if (highlights.hl3 && lines[2]) {
      lineElements.push(
        <div key="hl3" className={`HL-Line HL-Line-3${highlightLine === 3 ? ' HL-Highlight' : ''}`}>
          {lines[2]}
        </div>
      );
    }
    
    // Render Line 4 if enabled AND line exists in array
    if (highlights.hl4 && lines[3]) {
      lineElements.push(
        <div key="hl4" className={`HL-Line HL-Line-4${highlightLine === 4 ? ' HL-Highlight' : ''}`}>
          {lines[3]}
        </div>
      );
    }

    // Wrap all enabled lines in the styled container with color class
    return (
      <div className={`HL-Wrapper ${colorClass}`}>
        {lineElements}
      </div>
    );
  }, [highlights, lines, highlightLine, colorClass]); // Only recalculate when these dependencies change

  return (
    <>
      {/* Header section - contains team logos and play button */}
      <div className="header">
        {/* Logos component handles external URLs with local fallback */}
        <Logos team1Url={team1Url} team2Url={team2Url} />
        
        {/* Play button - always visible in top right */}
        <img src="/img/BILD_playbutton.svg" className="play-button" alt="Play" />
      </div>

      {/* Footer section - only shows if at least one highlight line is enabled */}
      {highlightLines && (
        <div className="footer">
          {highlightLines}
        </div>
      )}
    </>
  );
});

// Add display name for better debugging
Header.displayName = 'Header';