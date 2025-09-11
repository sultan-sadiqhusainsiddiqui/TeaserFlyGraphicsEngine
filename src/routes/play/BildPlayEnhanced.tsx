import React, { useMemo } from "react";
import { QueryParams } from "../../hooks/useQueryParams";
import { useHighlightLines } from "../../hooks/useHighlightLines";
import { Emojis } from "./Emojis";

/**
 * Props interface for the BildPlayEnhanced component.
 */
interface BildPlayEnhancedProps {
  /** Parsed URL parameters containing emoji codes, headlines, and styling */
  params: QueryParams;
  /** Optional background image URL. Defaults to '/img/background.webp' */
  backgroundImageUrl?: string;
}

/**
 * Bild Play 7-Color System with exact brand colors.
 * Each variant provides distinct visual identity for different content themes.
 */
const BILD_PLAY_COLORS = {
  variant1: "BILD-Color-1", // Orange #e6700f
  variant2: "BILD-Color-2", // Purple #9362ae
  variant3: "BILD-Color-3", // Dark Red #a11209
  variant4: "BILD-Color-4", // Green #5b6731
  variant5: "BILD-Color-5", // Blue #476bbc
  variant6: "BILD-Color-6", // White #ffffff (dark text)
  variant7: "BILD-Color-7", // Black #000000
};

/**
 * Bild Play-themed template component for displaying emoji-based graphics.
 *
 * Features:
 * - Emoji display (single emoji from /emojis/bild-play/ directory)
 * - 7 color variants (variant1-variant7) with distinct brand colors
 * - Highlight text rendering with customizable line visibility
 * - 193x344px standard layout dimensions
 *
 * Color Variants:
 * - variant1: Orange (#e6700f) - Playful/Fun content
 * - variant2: Purple (#9362ae) - Creative/Artistic content
 * - variant3: Dark Red (#a11209) - Bold/Strong content
 * - variant4: Green (#5b6731) - Natural/Fresh content
 * - variant5: Blue (#476bbc) - Professional/Trust content
 * - variant6: White (#ffffff) - Clean/Minimal content (with dark text)
 * - variant7: Black (#000000) - Premium/Elegant content
 *
 * @param props - Component props
 * @returns Rendered Bild Play template
 *
 * @example
 * ```tsx
 * <BildPlayEnhanced
 *   params={{ emoji: "freude", style: "variant1", hl1: true, hl2: true }}
 *   backgroundImageUrl="/img/background.webp"
 * />
 * ```
 */
export const BildPlayEnhanced: React.FC<BildPlayEnhancedProps> = ({
  params,
  backgroundImageUrl = "/img/background.webp",
}) => {
  const colorClass = useMemo(() => {
    // Map all 7 variants to Bild Play colors
    switch (params.stl) {
      case "variant1":
        return BILD_PLAY_COLORS.variant1; // Orange
      case "variant2":
        return BILD_PLAY_COLORS.variant2; // Purple
      case "variant3":
        return BILD_PLAY_COLORS.variant3; // Dark Red
      case "variant4":
        return BILD_PLAY_COLORS.variant4; // Green
      case "variant5":
        return BILD_PLAY_COLORS.variant5; // Blue
      case "variant6":
        return BILD_PLAY_COLORS.variant6; // White
      case "variant7":
        return BILD_PLAY_COLORS.variant7; // Black
      default:
        return BILD_PLAY_COLORS.variant1; // Default to orange
    }
  }, [params.stl]);

  const highlightLines = useHighlightLines(params, { colorClass });

  // return (
  //   <div className="thumbnail standard-layout">
  //     <img
  //       src={backgroundImageUrl}
  //       alt="Background"
  //       className="background-img"
  //     />

  //     <div className="header">
  //       <Emojis emojiKey={params.emj
  //       } />
  //       <img
  //         src="/img/BILD_playbutton.svg"
  //         className="play-button"
  //         alt="Play"
  //       />
  //     </div>
  //     {params.hl &&

  //     <div>
  //       { params.hl}
        
        
  //     </div>
  //     }


  //   </div>
  // );
return (
  <div
    style={{
      height: 'calc(100dvh - 30px)', // ✅ Avoid scroll by subtracting a bit
      width: '100vw',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      margin: 0,
      padding: 0,
      boxSizing: 'border-box',
      backgroundColor: '#f0f0f0',
    }}
  >
    <div
      style={{
        position: "relative",
        height: "100%",
        aspectRatio: "193 / 344",
        overflow: "hidden",
        fontFamily: "'GothamCondBold', sans-serif",

      }}
    >
      {/* Background Image */}
      <img
        src={backgroundImageUrl}
        alt="Background"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
      />

      {/* Header Row: Emoji + Play Button */}
      <div
        style={{
          position: "absolute",
          top: "3vh",
          left: 0,
          right: 0,
          padding: "0 4vh",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 2,
        }}
      >
        <Emojis emojiKey={params.emj} />
        <img
          src="/img/BILD_playbutton.svg"
          alt="Play"
          style={{
            width: "6vh",
            height: "6vh",
          }}
        />
      </div>

      {/* Headline Wrapper */}
      {params.hl && (
        <div
          style={{
            position: "absolute",
            bottom: "1vh",
            left: "1vh",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            gap: "0.5vh",
            maxWidth: "100%",

          }}
        >
          {params.hl.split("\n").map((line, index) => (
            <div
              key={index}
              style={{
                display: "inline-flex",
                padding: "0 0.6vh",
                fontSize: "4.5vh",
                lineHeight: "4.8vh",
                alignItems: "center",
                width: "fit-content",
                maxWidth: "100%",
                whiteSpace: "nowrap",
                fontFamily: "'GothamCondBold', sans-serif",
                fontWeight: "bold",
                backgroundColor: params.hlb || "transparent",
                color: params.stl === "variant6" ? "#000" : "#fff",
              }}
            >
              {line}
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);










  
};
