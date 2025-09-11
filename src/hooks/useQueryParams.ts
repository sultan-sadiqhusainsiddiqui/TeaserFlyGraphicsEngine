// import { useMemo, useState, useEffect } from 'react';

// /**
//  * Interface defining all possible URL parameters for the teaserfly templates.
//  * 
//  * Supports two parameter formats:
//  * 1. Individual parameters: h, l2, l3, t1, t2, emj, s, show, etc.
//  * 2. Compact format: c=text.teams.style.display.image
//  */

// export interface QueryParams {
//   iu?: string;   // Image URL
//   iz?: number;   // Image Zoom
//   ix?: number;   // Image X Position
//   iy?: number;   // Image Y Position
//   ir?: number;   // Image Rotation

//   hl: string;   // Headline
//   hlb?: string;  // Headline Background
//   hls: number;  // Headline Size
//   hlp: string;  // Headline Position

//   sl?: string;   // Subline
//   lyt: string;  // Layout
//   stl: string;  // Style

//   bdg?: string;  // Badges
//   ibdg?: string; // Info Badge

//   tlo?: string;  // Teams Logo 1
//   tlt?: string;  // Teams Logo 2

//   emj?: string;  // Emoji
// }



// /**
//  * Custom React hook for parsing URL parameters for teaserfly templates.
//  * 
//  * Supports both individual and compact parameter formats:
//  * 
//  * **Individual Format:**
//  * - h: Headline text
//  * - l2, l3, l4: Additional text lines  
//  * - t1, t2: Team codes for Bundesliga templates (e.g., FCB, BVB)
//  * - emj: Emoji name for Bild Play templates (e.g., freude, lecker)
//  * - s: Style variant (v1-v4 for Bundesliga, variant1-variant7 for Bild Play)
//  * - show: Which lines to display (e.g., "123" shows lines 1, 2, 3)
//  * 
//  * **Compact Format:**
//  * - c: Combined format as "text.teams.style.display.image"
//  * 
//  * @returns {QueryParams} Parsed parameters object
//  * 
//  * @example
//  * // URL: #?h=Der+Klassiker&t1=FCB&t2=BVB&s=v1&show=123
//  * const params = useQueryParams();
//  * // Returns: { headline: "Der Klassiker", team1: "FCB", team2: "BVB", style: "variant1", hl1: true, hl2: true, hl3: true, ... }
//  */
// export const useQueryParams = (): QueryParams => {
//   const [currentHash, setCurrentHash] = useState(() => window.location.hash);
  
//   useEffect(() => {
//     const handleHashChange = () => {
//       const newHash = window.location.hash;
//       if (newHash !== currentHash) {
//         setCurrentHash(newHash);
//       }
//     };
//     window.addEventListener('hashchange', handleHashChange);
//     return () => window.removeEventListener('hashchange', handleHashChange);
//   }, [currentHash]);
  
//   return useMemo(() => {
//     const queryString = currentHash.includes('?') ? currentHash.split('?')[1] : '';
//     const urlSearchParams = new URLSearchParams(queryString);
    
//     const configParam = urlSearchParams.get('c');
    
//     if (configParam) {
//       const segments = configParam.split('.');
//       const [textSeg = '', teamsSeg = '', styleSeg = '1', displaySeg = '', imageSeg = ''] = segments;
      
//       const textParts = textSeg.split('|');
//       const lines: string[] = [];
//       if (textParts[0]) lines.push(textParts[0]);
//       if (textParts[1]) lines.push(textParts[1]);
//       if (textParts[2]) lines.push(textParts[2]);
//       if (textParts[3]) lines.push(textParts[3]);
      
//       const teamParts = teamsSeg.split(',');
//       const team1 = teamParts[0] || undefined;
//       const team2 = teamParts[1] || undefined;
      
//       const styleNum = styleSeg || '1';
//       const style = styleNum === '1' ? 'variant1' : styleNum === '2' ? 'variant2' : styleNum === '3' ? 'variant3' : 'variant4';
      
//       const displayParts = displaySeg.split('+');
//       const showLines = displayParts[0] || '';
//       const highlightLine = displayParts[1];
      
//       const hl1 = showLines.includes('1');
//       const hl2 = showLines.includes('2');
//       const hl3 = showLines.includes('3');
//       const hl4 = showLines.includes('4');
//       const highlight = highlightLine && ['1', '2', '3', '4'].includes(highlightLine) ? parseInt(highlightLine) : undefined;
      
//       const imageParts = imageSeg.split(',');
//       const imageX = imageParts[0] ? parseFloat(imageParts[0]) : undefined;
//       const imageY = imageParts[1] ? parseFloat(imageParts[1]) : undefined;
//       const imageZoom = imageParts[2] ? parseFloat(imageParts[2]) : undefined;
      
//       return {
//         headline: lines[0],
//         lines,
//         team1,
//         team2,
//         style,
//         hl1,
//         hl2,
//         hl3,
//         hl4,
//         highlight,
//         imageX,
//         imageY,
//         imageZoom,
//         emoji: undefined, // Note: emoji not supported in compact format yet
//       };
//     }
    
//     const headline = urlSearchParams.get('h') || undefined;
//     const line2 = urlSearchParams.get('l2') || undefined;
//     const line3 = urlSearchParams.get('l3') || undefined;
//     const line4 = urlSearchParams.get('l4') || undefined;
    
//     const lines: string[] = [];
//     if (headline) lines.push(headline);
//     if (line2) lines.push(line2);
//     if (line3) lines.push(line3);
//     if (line4) lines.push(line4);
//     const team1 = urlSearchParams.get('t1') || undefined;
//     const team2 = urlSearchParams.get('t2') || undefined;
    
//     const styleParam = urlSearchParams.get('s');
//     const style = (['v1', 'v2', 'v3', 'v4'].includes(styleParam as any)) 
//       ? (styleParam === 'v1' ? 'variant1' : styleParam === 'v2' ? 'variant2' : styleParam === 'v3' ? 'variant3' : 'variant4')
//       : 'variant1';
    
//     const showParam = urlSearchParams.get('show') || '';
//     const hl1 = showParam.includes('1');
//     const hl2 = showParam.includes('2');
//     const hl3 = showParam.includes('3');
//     const hl4 = showParam.includes('4');
//     const highlightParam = urlSearchParams.get('hi');
//     const highlight = highlightParam && ['1', '2', '3', '4'].includes(highlightParam) 
//       ? parseInt(highlightParam) 
//       : undefined;
//     const emoji = urlSearchParams.get('emj') || undefined;
    
//     return {
//       headline,
//       lines,
//       team1,
//       team2,
//       style,
//       hl1,
//       hl2,
//       hl3,
//       hl4,
//       highlight,
//       imageX: undefined,
//       imageY: undefined,
//       imageZoom: undefined,
//       emoji,
//     };
//   }, [currentHash]);
// };
import { useMemo, useState, useEffect } from 'react';

/**
 * Interface defining all supported query params for the teaserfly templates.
 * Based on new URL structure (e.g., ?hl=...&iu=...&iz=...).
 */
export interface QueryParams {
  iu?: string;   // Image URL
  iz?: number;   // Image Zoom
  ix?: number;   // Image X Position
  iy?: number;   // Image Y Position
  ir?: number;   // Image Rotation

  hl?: string;    // Headline (required)
  hlb?: string;  // Headline Background
  hls?: number;   // Headline Size (required)
  hlp?: string;   // Headline Position (required)

  sl?: string;   // Subline
  lyt?: string;   // Layout (required)
  stl?: string;   // Style (required)

  bdg?: string;  // Badges
  ibdg?: string; // Info Badge

  tlo?: string;  // Teams Logo 1
  tlt?: string;  // Teams Logo 2

  emj?: string;  // Emoji
}

/**
 * Custom React hook to read and parse the query params for teaserfly.
 * It watches the window.location.hash (URL fragment).
 *
 * @returns {Partial<QueryParams>} object with all parsed values
 */
export const useQueryParams = (): Partial<QueryParams> => {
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
    const queryString = currentHash.includes('?') ? currentHash.split('?')[1] : '';
    const urlSearchParams = new URLSearchParams(queryString);

    const parseNumber = (value: string | null): number | undefined => {
      if (!value) return undefined;
      const num = parseFloat(value);
      return isNaN(num) ? undefined : num;
    };

    const params: Partial<QueryParams> = {
      iu: urlSearchParams.get('iu') || undefined,
      iz: parseNumber(urlSearchParams.get('iz')),
      ix: parseNumber(urlSearchParams.get('ix')),
      iy: parseNumber(urlSearchParams.get('iy')),
      ir: parseNumber(urlSearchParams.get('ir')),

      hl: urlSearchParams.get('hl') || '',
      hlb: urlSearchParams.get('hlb') || undefined,
      hls: parseNumber(urlSearchParams.get('hls')) || 0,
      hlp: urlSearchParams.get('hlp') || '',

      sl: urlSearchParams.get('sl') || undefined,
      lyt: urlSearchParams.get('lyt') || '',
      stl: urlSearchParams.get('stl') || '',

      bdg: urlSearchParams.get('bdg') || undefined,
      ibdg: urlSearchParams.get('ibdg') || undefined,

      tlo: urlSearchParams.get('tlo') || undefined,
      tlt: urlSearchParams.get('tlt') || undefined,

      emj: urlSearchParams.get('emj') || undefined,
    };

    return params;
  }, [currentHash]);
};
