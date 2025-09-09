import React, { useMemo } from "react";
import { QueryParams } from "../../hooks/useQueryParams";
import { useHighlightLines } from "../../hooks/useHighlightLines";
import { Logos } from "./Logos";

/**
 * Props interface for the BundesligaEnhanced component.
 */
interface BundesligaEnhancedProps {
  /** Parsed URL parameters containing team codes, headlines, and styling */
  params: QueryParams;
  /** Optional background image URL. Defaults to '/img/background.webp' */
  backgroundImageUrl?: string;
}

/**
 * Bundesliga-themed template component for displaying football team graphics.
 *
 * Features:
 * - Team logo display (up to 2 teams from /bundesliga/ directory)
 * - 4 color variants (v1-v4) with Bundesliga brand colors
 * - Highlight text rendering with customizable line visibility
 * - 193x344px standard layout dimensions
 *
 * Color Variants:
 * - v1: White text on red background
 * - v2: Red text on white background
 * - v3: White text on green background
 * - v4: Green text on white background
 *
 * @param props - Component props
 * @returns Rendered Bundesliga template
 *
 * @example
 * ```tsx
 * <BundesligaEnhanced
 *   params={{ team1: "FCB", team2: "BVB", style: "variant1", hl1: true, hl2: true }}
 *   backgroundImageUrl="/img/field.jpg"
 * />
 * ```
 */
export const BundesligaEnhanced: React.FC<BundesligaEnhancedProps> = ({
  params,
  backgroundImageUrl = "/img/background.webp",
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
    <div className="thumbnail standard-layout">
      <img
        src={backgroundImageUrl}
        alt="Background"
        className="background-img"
      />

      <div className="header">
        <Logos team1Url={params.team1} team2Url={params.team2} />
        <img
          src="/img/BILD_playbutton.svg"
          className="play-button"
          alt="Play"
        />
      </div>

      {highlightLines && <div className="footer">{highlightLines}</div>}
    </div>
  );
};
