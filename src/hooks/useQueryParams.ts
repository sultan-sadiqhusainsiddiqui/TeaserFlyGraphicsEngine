import { useMemo, useState, useEffect } from 'react';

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
