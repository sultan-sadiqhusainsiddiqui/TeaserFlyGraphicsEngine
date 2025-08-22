import React, { useCallback, useState } from 'react';

interface LogosProps {
  team1Url?: string;
  team2Url?: string;
}

export const Logos: React.FC<LogosProps> = React.memo(({ team1Url, team2Url }) => {
  const [team1HasErrored, setTeam1HasErrored] = useState(false);
  const [team2HasErrored, setTeam2HasErrored] = useState(false);
  
  const getLogoSource = (teamUrl?: string, fallbackName?: string): string => {
    if (teamUrl && (teamUrl.startsWith('http://') || teamUrl.startsWith('https://'))) {
      return teamUrl;
    }
    if (fallbackName) {
      return `/bull/${fallbackName}`;
    }
    return teamUrl ? `/bull/${teamUrl}` : '/bull/buli-logo_SVW.svg';
  };

  const showSecondLogo = team2Url !== undefined || team1Url !== undefined;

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
      <img 
        src={getLogoSource(team1Url, 'buli-logo_SVW.svg')} 
        className="club-logo" 
        alt="Club 1" 
        onError={handleTeam1Error}
      />
      {showSecondLogo && (
        <img 
          src={getLogoSource(team2Url, 'buli-logo_BVB.svg')} 
          className="club-logo second"
          alt="Club 2" 
          onError={handleTeam2Error}
        />
      )}
    </div>
  );
});

Logos.displayName = 'Logos';