import React, { useCallback, useState } from 'react';

/**
 * Props interface for the Emojis component.
 */
interface EmojisProps {
  /** Emoji filename key (without .png extension). If undefined, shows white circle placeholder. */
  emojiKey?: string;
}

/**
 * Component for displaying Bild Play emojis with error handling and fallbacks.
 * 
 * Features:
 * - Loads emojis from `/emojis/bild-play/EMOJIKEY.png` path
 * - White circle placeholder when no emoji key provided
 * - Automatic fallback to white circle on load errors
 * - Support for external emoji URLs (http/https)
 * - 38x38px emoji dimensions with 4px border radius
 * 
 * Available Emoji Keys (26 total):
 * - Positive: freude, solustig, ideegutzuwissen, hurraparty, wowsoschoen, lecker
 * - Love/Cute: liebe, awwhachja, awwhachja2, geruehrt
 * - Thinking: gruebeln, gruebeln2, achso, echtjetzt  
 * - Playful: zwinkern, zwinkern2, verruecktalbern, psstgeheim
 * - Shy/Awkward: peinlich, peinlich2, unangenehm
 * - Negative: oopsoje, ekeligschwindelig, sotraurig, wuetend, wuetend2
 * 
 * @param props - Component props
 * @returns Rendered emoji or fallback
 * 
 * @example
 * ```tsx
 * // Happy emoji
 * <Emojis emojiKey="freude" />
 * 
 * // External emoji URL
 * <Emojis emojiKey="https://example.com/custom.png" />
 * 
 * // White circle placeholder
 * <Emojis />
 * ```
 */
export const Emojis: React.FC<EmojisProps> = React.memo(({ emojiKey }) => {
  const [emojiHasErrored, setEmojiHasErrored] = useState(false);
  
  const getEmojiSource = (emoji?: string): string => {
    if (!emoji) {
      // Return white circle as default placeholder
      return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='38' height='38'%3E%3Ccircle cx='19' cy='19' r='17' fill='white' stroke='%23ddd' stroke-width='2'/%3E%3C/svg%3E";
    }
    
    // If it's already a full URL, use as-is
    if (emoji.startsWith('http://') || emoji.startsWith('https://')) {
      return emoji;
    }
    
    // Build path to our emoji assets
    return `/emojis/bild-play/${emoji}.png`;
  };

  const handleEmojiError = useCallback((e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    if (!emojiHasErrored) {
      setEmojiHasErrored(true);
      // Fallback to white circle if emoji fails to load
      target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='38' height='38'%3E%3Ccircle cx='19' cy='19' r='17' fill='white' stroke='%23ddd' stroke-width='2'/%3E%3C/svg%3E";
    }
  }, [emojiHasErrored]);
  
  return (
    <div className="bild-emojis">
      <img 
        src={getEmojiSource(emojiKey)} 
        className="bild-emoji" 
        alt="Bild Play Emoji" 
        onError={handleEmojiError}
      />
    </div>
  );
});

Emojis.displayName = 'Emojis';