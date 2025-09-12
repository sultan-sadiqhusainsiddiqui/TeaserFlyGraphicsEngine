import React from "react";
import { useQueryParams, QueryParams } from "../../hooks/useQueryParams";
import { Emojis } from "./Emojis";
import { CroppedBackground } from "../../components/CroppedBackGround.tsx";

const BildPlayEnhanced: React.FC = () => {
  const params: Partial<QueryParams> = useQueryParams();
  const Styles = {
    1: { headline: "#FFFFFF", background: "#000000" },
    2: { headline: "#FFFFFF", background: "#476BBC" },
    3: { headline: "#FFFFFF", background: "#5B6731" },
    4: { headline: "#FFFFFF", background: "#9362AE" },
    5: { headline: "#FFFFFF", background: "#A11209" },
    6: { headline: "#FFFFFF", background: "#E6700F" },
    7: { headline: "#000000", background: "#FFFFFF" },
  };

  return (
    <div
      style={{
        position: "relative",
        height: "calc(100dvh - 20px)",
        width: "calc((100dvh - 20px) * 193 / 344)",
        margin: "0 auto",
        overflow: "hidden",
        fontFamily: "'GothamCondBold', sans-serif",
      }}
    >
      {/* Background Image */}
      <CroppedBackground />

      {/* Header Row */}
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
          {params.hl.split("\n").map((line, index) => {
            const styleKey = Number(params.stl) as keyof typeof Styles;
            const styleSet = Styles[styleKey] || Styles[1];

            return (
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
                  color: styleSet.headline,
                  backgroundColor: params.hlb
                    ? styleSet.background
                    : "transparent",
                }}
              >
                {line}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BildPlayEnhanced;
