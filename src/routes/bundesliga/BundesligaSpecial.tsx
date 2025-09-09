import React, { useMemo } from "react";
import { QueryParams } from "../../hooks/useQueryParams";
import { useHighlightLines } from "../../hooks/useHighlightLines";
import { Logos } from "./Logos";

/**
 * Props interface for the BundesligaSpecial component.
 */
interface BundesligaSpecialProps {
  /** Parsed URL parameters containing team codes, headlines, and styling */
  params: QueryParams;
  /** Optional background image URL. Defaults to '/img/background.webp' */
  backgroundImageUrl?: string;
  /** Optional foreground image URL for the central image frame */
  foregroundImageUrl?: string;
}

/**
 * Bundesliga Special Layout - Alternative template with blurred background and central image.
 *
 * Features:
 * - Team logo display (up to 2 teams from /bundesliga/ directory)
 * - 4 color variants (v1-v4) with Bundesliga brand colors
 * - Blurred background image with 40px blur effect
 * - Central foreground image frame (164px max height)
 * - Highlight text rendering with customizable line visibility
 * - 193x344px special layout dimensions
 * - Flex column layout structure
 *
 * Layout Structure:
 * - Header: Team logos and play button (50px height)
 * - Image Frame: Central foreground image (flexible height, max 164px)
 * - Footer: Highlight text lines
 *
 * @param props - Component props
 * @returns Rendered Bundesliga special layout template
 *
 * @example
 * ```tsx
 * <BundesligaSpecial
 *   params={{ team1: "FCB", team2: "BVB", style: "variant1", hl1: true, hl2: true }}
 *   backgroundImageUrl="/img/field.jpg"
 *   foregroundImageUrl="/img/player.png"
 * />
 * ```
 */
export const BundesligaSpecial: React.FC<BundesligaSpecialProps> = ({
  params,
  backgroundImageUrl = "/img/background.webp",
  foregroundImageUrl = "/img/background.webp",
}) => {
  const colorClass = useMemo(() => {
    switch (params.style) {
      case "variant1":
        return "HL-Color-1";
      case "variant2":
        return "HL-Color-2";
      case "variant3":
        return "HL-Color-3";
      case "variant4":
        return "HL-Color-4";
      default:
        return "HL-Color-1";
    }
  }, [params.style]);

  const highlightLines = useHighlightLines(params, { colorClass });

  return (
    <div className="thumbnail special-layout">
      <img
        src={backgroundImageUrl}
        alt="Background"
        className="background-img blurred"
      />

      <div className="special-inner">
        <div className="header">
          <Logos team1Url={params.team1} team2Url={params.team2} />
          <img
            src="/img/BILD_playbutton.svg"
            className="play-button"
            alt="Play"
          />
        </div>

        <div className="image-frame">
          <img
            src={foregroundImageUrl}
            alt="Foreground"
            className="foreground-img"
          />
        </div>

        {highlightLines && <div className="footer">{highlightLines}</div>}
      </div>
    </div>
  );
};
