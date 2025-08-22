import { useMemo, useState, useEffect } from 'react';

/**
 * TypeScript interface defining the structure of parsed query parameters
 * Provides type safety for all URL parameters used by the application
 */
export interface QueryParams {
  headline?: string; // Optional headline text with line breaks (e.g. ?headline=Line1%0ALine2%0ALine3%0ALine4)
  lines: string[];   // Parsed lines from headline split by line breaks
  team1?: string;    // Optional first team logo URL or filename (e.g. ?team1=https://example.com/logo.svg)
  team2?: string;    // Optional second team logo URL or filename (e.g. ?team2=buli-logo_BVB.svg)
  style: 'variant1' | 'variant2' | 'variant3' | 'variant4'; // Color scheme (defaults to variant1)
  hl1: boolean;      // Whether to show highlight line 1 (e.g. ?hl1=true)
  hl2: boolean;      // Whether to show highlight line 2 (e.g. ?hl2=true)
  hl3: boolean;      // Whether to show highlight line 3 (e.g. ?hl3=true)
  hl4: boolean;      // Whether to show highlight line 4 (e.g. ?hl4=true)
  highlight?: number; // Which line to highlight with inverted colors (1-4, e.g. ?highlight=3)
}

/**
 * Custom React hook that parses URL query parameters and returns typed values
 * Designed to work with HashRouter - parses parameters from URL hash portion
 * Automatically updates when URL changes (no page refresh needed)
 * 
 * Example usage:
 * const { headline, team1, team2, style, hl1, hl2, hl3, hl4 } = useQueryParams();
 */
export const useQueryParams = (): QueryParams => {
  // State to store the hash value directly for better performance
  const [currentHash, setCurrentHash] = useState(() => window.location.hash);
  
  /**
   * Optimized event listener setup with direct hash state management
   * Reduces unnecessary state updates and improves performance
   */
  useEffect(() => {
    const handleHashChange = () => {
      const newHash = window.location.hash;
      // Only update state if hash actually changed
      if (newHash !== currentHash) {
        setCurrentHash(newHash);
      }
    };
    
    // Add event listener for browser hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    // Cleanup function to remove event listener
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentHash]);
  
  return useMemo(() => {
    /**
     * Parse query parameters from URL hash for HashRouter compatibility
     * HashRouter URLs look like: http://example.com/#/?param1=value1&param2=value2
     */
    // Use currentHash state instead of window.location.hash for consistency
    const queryString = currentHash.includes('?') ? currentHash.split('?')[1] : '';
    const urlSearchParams = new URLSearchParams(queryString);
    
    // Parse optional headline text from ?headline parameter and properly handle line breaks
    const headline = urlSearchParams.get('headline') || undefined;
    
    // Parse lines from headline by splitting on actual newline characters
    // URLSearchParams automatically decodes %0A to \n
    // Only include lines that are explicitly provided - no fallbacks
    const lines: string[] = [];
    
    if (headline) {
      // Split on newlines and filter out empty lines
      const parsedLines = headline.split('\n').map(line => line.trim()).filter(line => line.length > 0);
      
      // Add only the lines that were actually provided
      parsedLines.forEach(line => {
        lines.push(line);
      });
    }
    
    // Parse team logo URLs/filenames from ?team1 and ?team2 parameters
    const team1 = urlSearchParams.get('team1') || undefined;
    const team2 = urlSearchParams.get('team2') || undefined;
    
    /**
     * Parse style variant with type safety and default fallback
     * Only accepts valid variant values, defaults to variant1 if invalid/missing
     */
    const styleParam = urlSearchParams.get('style');
    const style = (['variant1', 'variant2', 'variant3', 'variant4'] as const).includes(styleParam as any) 
      ? (styleParam as 'variant1' | 'variant2' | 'variant3' | 'variant4')
      : 'variant1'; // Safe default if invalid or missing
    
    /**
     * Parse boolean highlight flags - only true if explicitly set to 'true'
     * All other values (including missing parameters) default to false
     */
    const hl1 = urlSearchParams.get('hl1') === 'true';
    const hl2 = urlSearchParams.get('hl2') === 'true';
    const hl3 = urlSearchParams.get('hl3') === 'true';
    const hl4 = urlSearchParams.get('hl4') === 'true';
    
    // Parse which line to highlight (inverted colors) - must be 1, 2, 3, or 4
    const highlightParam = urlSearchParams.get('highlight');
    const highlight = highlightParam && ['1', '2', '3', '4'].includes(highlightParam) 
      ? parseInt(highlightParam) 
      : undefined;
    
    // Return typed object with all parsed parameters
    return {
      headline,
      lines,
      team1,
      team2,
      style,
      hl1,
      hl2,
      hl3,
      hl4,
      highlight,
    };
  }, [currentHash]); // Re-compute when currentHash state changes
};