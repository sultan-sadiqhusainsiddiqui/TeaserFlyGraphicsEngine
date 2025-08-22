import React, { useMemo } from 'react';
import { Header } from './components/Header';
import { Logos } from './components/Logos';
import { useQueryParams } from './hooks/useQueryParams';
import './style.css';

const App: React.FC = () => {
  const { lines, team1, team2, style, hl1, hl2, hl3, hl4, highlight } = useQueryParams();
  const highlights = useMemo(() => ({ hl1, hl2, hl3, hl4 }), [hl1, hl2, hl3, hl4]);
  
  return (
    <div className="layout-wrapper">
      
      <div className="thumbnail standard-layout">
        <img src="/img/background.webp" alt="Background" className="background-img" />
        
        <Header
          lines={lines}
          team1Url={team1}
          team2Url={team2}
          styleVariant={style}
          highlights={highlights}
          highlightLine={highlight}
        />
      </div>
      
      <div className="thumbnail special-layout">
        <img src="/img/background.webp" alt="Background" className="background-img blurred" />
        
        <div className="special-inner">
          <div className="header">
            <Logos team1Url={team1} team2Url={team2} />
            <img src="/img/BILD_playbutton.svg" className="play-button" alt="Play" />
          </div>
          
          <div className="image-frame">
            <img src="/img/background.webp" alt="Image" className="foreground-img" />
          </div>
          
          {(hl1 || hl2 || hl3 || hl4) && (
            <div className="footer">
              <div className={`HL-Wrapper ${style === 'variant1' ? 'HL-Color-1' : style === 'variant2' ? 'HL-Color-2' : style === 'variant3' ? 'HL-Color-3' : 'HL-Color-4'}`}>
                {hl1 && lines[0] && (
                  <div className={`HL-Line HL-Line-1${highlight === 1 ? ' HL-Highlight' : ''}`}>
                    {lines[0]}
                  </div>
                )}
                {hl2 && lines[1] && (
                  <div className={`HL-Line HL-Line-2${highlight === 2 ? ' HL-Highlight' : ''}`}>
                    {lines[1]}
                  </div>
                )}
                {hl3 && lines[2] && (
                  <div className={`HL-Line HL-Line-3${highlight === 3 ? ' HL-Highlight' : ''}`}>
                    {lines[2]}
                  </div>
                )}
                {hl4 && lines[3] && (
                  <div className={`HL-Line HL-Line-4${highlight === 4 ? ' HL-Highlight' : ''}`}>
                    {lines[3]}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      
    </div>
  );
};

export default App;