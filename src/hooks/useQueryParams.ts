import { useMemo, useState, useEffect } from 'react';

export interface QueryParams {
  headline?: string;
  lines: string[];
  team1?: string;
  team2?: string;
  style: 'variant1' | 'variant2' | 'variant3' | 'variant4';
  hl1: boolean;
  hl2: boolean;
  hl3: boolean;
  hl4: boolean;
  highlight?: number;
}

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
    const queryString = currentHash.includes('?') ? currentHash.split('?')[1] : '';
    const urlSearchParams = new URLSearchParams(queryString);
    const headline = urlSearchParams.get('h') || undefined;
    const line2 = urlSearchParams.get('l2') || undefined;
    const line3 = urlSearchParams.get('l3') || undefined;
    const line4 = urlSearchParams.get('l4') || undefined;
    
    const lines: string[] = [];
    if (headline) lines.push(headline);
    if (line2) lines.push(line2);
    if (line3) lines.push(line3);
    if (line4) lines.push(line4);
    const team1 = urlSearchParams.get('t1') || undefined;
    const team2 = urlSearchParams.get('t2') || undefined;
    
    const styleParam = urlSearchParams.get('s');
    const style = (['v1', 'v2', 'v3', 'v4'].includes(styleParam as any)) 
      ? (styleParam === 'v1' ? 'variant1' : styleParam === 'v2' ? 'variant2' : styleParam === 'v3' ? 'variant3' : 'variant4')
      : 'variant1';
    
    const showParam = urlSearchParams.get('show') || '';
    const hl1 = showParam.includes('1');
    const hl2 = showParam.includes('2');
    const hl3 = showParam.includes('3');
    const hl4 = showParam.includes('4');
    const highlightParam = urlSearchParams.get('hi');
    const highlight = highlightParam && ['1', '2', '3', '4'].includes(highlightParam) 
      ? parseInt(highlightParam) 
      : undefined;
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
  }, [currentHash]);
};