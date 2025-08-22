import React, { useMemo } from 'react';
import { Logos } from './Logos';

interface HeaderProps {
  lines: string[];
  team1Url?: string;
  team2Url?: string;
  styleVariant: 'variant1' | 'variant2' | 'variant3' | 'variant4';
  highlights: {
    hl1: boolean;
    hl2: boolean;
    hl3: boolean;
    hl4: boolean;
  };
  highlightLine?: number;
}

export const Header: React.FC<HeaderProps> = React.memo(({ 
  lines,
  team1Url, 
  team2Url, 
  styleVariant,
  highlights,
  highlightLine 
}) => {
  
  const colorClass = useMemo(() => {
    switch (styleVariant) {
      case 'variant1': return 'HL-Color-1';
      case 'variant2': return 'HL-Color-2';
      case 'variant3': return 'HL-Color-3';
      case 'variant4': return 'HL-Color-4';
      default: return 'HL-Color-1';
    }
  }, [styleVariant]);

  const highlightLines = useMemo(() => {
    const lineElements: JSX.Element[] = [];
    const hasHighlights = highlights.hl1 || highlights.hl2 || highlights.hl3 || highlights.hl4;
    if (!hasHighlights) return null;
    if (highlights.hl1 && lines[0]) {
      lineElements.push(
        <div key="hl1" className={`HL-Line HL-Line-1${highlightLine === 1 ? ' HL-Highlight' : ''}`}>
          {lines[0]}
        </div>
      );
    }
    if (highlights.hl2 && lines[1]) {
      lineElements.push(
        <div key="hl2" className={`HL-Line HL-Line-2${highlightLine === 2 ? ' HL-Highlight' : ''}`}>
          {lines[1]}
        </div>
      );
    }
    if (highlights.hl3 && lines[2]) {
      lineElements.push(
        <div key="hl3" className={`HL-Line HL-Line-3${highlightLine === 3 ? ' HL-Highlight' : ''}`}>
          {lines[2]}
        </div>
      );
    }
    if (highlights.hl4 && lines[3]) {
      lineElements.push(
        <div key="hl4" className={`HL-Line HL-Line-4${highlightLine === 4 ? ' HL-Highlight' : ''}`}>
          {lines[3]}
        </div>
      );
    }

    return (
      <div className={`HL-Wrapper ${colorClass}`}>
        {lineElements}
      </div>
    );
  }, [highlights, lines, highlightLine, colorClass]);

  return (
    <>
      <div className="header">
        <Logos team1Url={team1Url} team2Url={team2Url} />
        <img src="/img/BILD_playbutton.svg" className="play-button" alt="Play" />
      </div>

      {highlightLines && (
        <div className="footer">
          {highlightLines}
        </div>
      )}
    </>
  );
});

Header.displayName = 'Header';