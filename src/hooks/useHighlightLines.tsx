import React, { useMemo } from 'react';
import { QueryParams } from './useQueryParams';

/**
 * Configuration for highlight line rendering.
 */
interface HighlightConfig {
  /** CSS class name for the wrapper element (e.g., 'HL-Color-1' for Bundesliga, 'BILD-Color-1' for Bild Play) */
  colorClass: string;
}

/**
 * Custom hook for rendering highlight text lines with consistent styling and behavior.
 * 
 * Extracts common highlight rendering logic used by both Bundesliga and Bild Play templates.
 * Handles conditional line display based on highlight flags and provides proper styling classes.
 * 
 * Features:
 * - Conditional line rendering based on hl1-hl4 flags
 * - Optional highlight styling for specific lines  
 * - Consistent class name structure
 * - Memoized for performance optimization
 * 
 * @param params - Query parameters containing lines, highlight flags, and highlight selection
 * @param config - Configuration object with color class
 * @returns JSX element with rendered highlight lines, or null if no highlights
 * 
 * @example
 * ```tsx
 * // Bundesliga usage
 * const highlightLines = useHighlightLines(params, { colorClass: 'HL-Color-1' });
 * 
 * // Bild Play usage  
 * const highlightLines = useHighlightLines(params, { colorClass: 'BILD-Color-3' });
 * ```
 */
export const useHighlightLines = (
  params: QueryParams,
  config: HighlightConfig
): JSX.Element | null => {
  const highlights = useMemo(() => ({ 
    hl1: params.hl1, 
    hl2: params.hl2, 
    hl3: params.hl3, 
    hl4: params.hl4 
  }), [params.hl1, params.hl2, params.hl3, params.hl4]);

  return useMemo(() => {
    const lineElements: JSX.Element[] = [];
    const hasHighlights = highlights.hl1 || highlights.hl2 || highlights.hl3 || highlights.hl4;
    
    if (!hasHighlights) return null;
    
    if (highlights.hl1 && params.lines[0]) {
      lineElements.push(
        <div key="hl1" className={`HL-Line HL-Line-1${params.highlight === 1 ? ' HL-Highlight' : ''}`}>
          {params.lines[0]}
        </div>
      );
    }
    if (highlights.hl2 && params.lines[1]) {
      lineElements.push(
        <div key="hl2" className={`HL-Line HL-Line-2${params.highlight === 2 ? ' HL-Highlight' : ''}`}>
          {params.lines[1]}
        </div>
      );
    }
    if (highlights.hl3 && params.lines[2]) {
      lineElements.push(
        <div key="hl3" className={`HL-Line HL-Line-3${params.highlight === 3 ? ' HL-Highlight' : ''}`}>
          {params.lines[2]}
        </div>
      );
    }
    if (highlights.hl4 && params.lines[3]) {
      lineElements.push(
        <div key="hl4" className={`HL-Line HL-Line-4${params.highlight === 4 ? ' HL-Highlight' : ''}`}>
          {params.lines[3]}
        </div>
      );
    }

    return (
      <div className={`HL-Wrapper ${config.colorClass}`}>
        {lineElements}
      </div>
    );
  }, [highlights, params.lines, params.highlight, config.colorClass]);
};