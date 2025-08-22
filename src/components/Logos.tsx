import React, { useCallback, useState } from 'react';

/**
 * Props interface for Logos component
 * Handles team logo URLs from query parameters
 */
interface LogosProps {
  team1Url?: string; // Optional URL for first team logo (external or local filename)
  team2Url?: string; // Optional URL for second team logo (external or local filename)
}

/**
 * Logos component renders team logos with smart fallback logic
 * Supports both external URLs and local files from the bull folder
 * Performance optimized with React.memo and error state tracking
 */
export const Logos: React.FC<LogosProps> = React.memo(({ team1Url, team2Url }) => {
  // Track error states to prevent multiple fallback attempts
  const [team1HasErrored, setTeam1HasErrored] = useState(false);
  const [team2HasErrored, setTeam2HasErrored] = useState(false);
  
  /**
   * Determines the correct logo source with fallback priority:
   * 1. External HTTP/HTTPS URLs (if provided and valid)
   * 2. Local files in bull folder (if filename provided)  
   * 3. Default fallback logos
   */
  const getLogoSource = (teamUrl?: string, fallbackName?: string): string => {
    // Priority 1: Use external URL if it's a complete HTTP/HTTPS URL
    if (teamUrl && (teamUrl.startsWith('http://') || teamUrl.startsWith('https://'))) {
      return teamUrl;
    }
    
    // Priority 2: Use fallback from bull folder if provided
    if (fallbackName) {
      return `/bull/${fallbackName}`;
    }
    
    // Priority 3: Treat teamUrl as local filename or use default SVW logo
    return teamUrl ? `/bull/${teamUrl}` : '/bull/buli-logo_SVW.svg';
  };

  // Show second logo if team2Url is provided, or if team1Url is provided (to maintain two-logo layout)
  const showSecondLogo = team2Url !== undefined || team1Url !== undefined;

  /**
   * Optimized error handlers using useCallback to prevent unnecessary re-renders
   * Includes error state tracking to prevent multiple fallback attempts
   */
  const handleTeam1Error = useCallback((e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    if (!team1HasErrored && target.src.startsWith('http')) {
      setTeam1HasErrored(true);
      target.src = '/bull/buli-logo_SVW.svg';
    }
  }, [team1HasErrored]);

  const handleTeam2Error = useCallback((e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    if (!team2HasErrored && target.src.startsWith('http')) {
      setTeam2HasErrored(true);
      target.src = '/bull/buli-logo_BVB.svg';
    }
  }, [team2HasErrored]);
  
  return (
    <div className="club-logos">
      {/* First team logo - always visible */}
      <img 
        src={getLogoSource(team1Url, 'buli-logo_SVW.svg')} 
        className="club-logo" 
        alt="Club 1" 
        onError={handleTeam1Error}
      />
      
      {/* Second team logo - only renders if team2Url is provided */}
      {showSecondLogo && (
        <img 
          src={getLogoSource(team2Url, 'buli-logo_BVB.svg')} 
          className="club-logo second" // 'second' class positions logo behind first one
          alt="Club 2" 
          onError={handleTeam2Error}
        />
      )}
    </div>
  );
});

// Add display name for better debugging
Logos.displayName = 'Logos';