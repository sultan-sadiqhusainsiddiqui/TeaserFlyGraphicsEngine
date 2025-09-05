import React, { useCallback, useState } from 'react';

/**
 * Props interface for the Logos component.
 */
interface LogosProps {
  /** First team code (e.g., "FCB", "BVB"). If undefined, shows white circle placeholder. */
  team1Url?: string;
  /** Second team code (e.g., "SGE", "RBL"). If undefined, shows white circle placeholder. */
  team2Url?: string;
}

/**
 * Component for displaying Bundesliga team logos with error handling and fallbacks.
 * 
 * Features:
 * - Loads team logos from `/bundesliga/TEAMCODE.svg` path
 * - White circle placeholders when no team code provided
 * - Automatic fallback to white circles on logo load errors
 * - Overlapping layout with second logo positioned behind first
 * - 38x38px logo dimensions with 4px border radius
 * 
 * Available Team Codes (59 total):
 * - 1. Bundesliga: FCB, BVB, RBL, SGE, SCF, HSV, M05, SVW, B04, BMG, VFB, FCA, STP, etc.
 * - 2. Bundesliga: H96, S04, ELV, KSC, DSC, SVD, PRM, EBS, FCK, SGF, SCP, F95, etc.
 * 
 * @param props - Component props
 * @returns Rendered team logos or placeholders
 * 
 * @example
 * ```tsx
 * // Bayern vs. Dortmund
 * <Logos team1Url="FCB" team2Url="BVB" />
 * 
 * // Single team (shows white circle for second)
 * <Logos team1Url="RBL" />
 * 
 * // No teams (shows two white circles)
 * <Logos />
 * ```
 */
export const Logos: React.FC<LogosProps> = React.memo(({ team1Url, team2Url }) => {
  const [team1HasErrored, setTeam1HasErrored] = useState(false);
  const [team2HasErrored, setTeam2HasErrored] = useState(false);
  
  const getLogoSource = (teamUrl?: string): string => {
    if (!teamUrl) {
      // Return white circle as default
      return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='38' height='38'%3E%3Ccircle cx='19' cy='19' r='17' fill='white' stroke='%23ddd' stroke-width='2'/%3E%3C/svg%3E";
    }
    
    if (teamUrl.startsWith('http://') || teamUrl.startsWith('https://')) {
      return teamUrl;
    }
    
    // All logos directly in bundesliga folder
    return `/bundesliga/${teamUrl.toLowerCase()}.svg`;
  };

  const showSecondLogo = team2Url !== undefined;

  const handleTeam1Error = useCallback((e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    if (!team1HasErrored) {
      setTeam1HasErrored(true);
      // Fallback to white circle if logo fails to load
      target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='38' height='38'%3E%3Ccircle cx='19' cy='19' r='17' fill='white' stroke='%23ddd' stroke-width='2'/%3E%3C/svg%3E";
    }
  }, [team1HasErrored]);

  const handleTeam2Error = useCallback((e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    if (!team2HasErrored) {
      setTeam2HasErrored(true);
      // Fallback to white circle if logo fails to load
      target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='38' height='38'%3E%3Ccircle cx='19' cy='19' r='17' fill='white' stroke='%23ddd' stroke-width='2'/%3E%3C/svg%3E";
    }
  }, [team2HasErrored]);
  
  return (
    <div className="club-logos">
      <img 
        src={getLogoSource(team1Url)} 
        className="club-logo" 
        alt="Club 1" 
        onError={handleTeam1Error}
      />
      {showSecondLogo && (
        <img 
          src={getLogoSource(team2Url)} 
          className="club-logo second"
          alt="Club 2" 
          onError={handleTeam2Error}
        />
      )}
    </div>
  );
});

Logos.displayName = 'Logos';