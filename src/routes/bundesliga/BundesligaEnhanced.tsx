import React from "react";
import { useQueryParams, QueryParams } from "../../hooks/useQueryParams";
import { CroppedBackground } from "../../components/CroppedBackGround.tsx";

const BundesligaEnhanced: React.FC = () => {
  const params: Partial<QueryParams> = useQueryParams();

  const Styles = {
    1: { headline: "#FFFFFF", background: "#0B9D5E" },
    2: { headline: "#0B9D5E", background: "#FFFFFF" },
    3: { headline: "#FFFFFF", background: "#DD0000" },
    4: { headline: "#DD0000", background: "#FFFFFF" },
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
        borderBottom: "4px",
      }}
    >
      {/* Cropped Background */}
      <CroppedBackground />

      {/* Logos Row */}
      <div
        style={{
          position: "absolute",
          top: "3vh",
          left: 0,
          right: 0,
          padding: "0 4vh",
          display: "flex",
          justifyContent: "space-between", // left vs right side
          alignItems: "center",
          zIndex: 2,
        }}
      >
        {/* Left side: team logos */}
        <div style={{ display: "flex", alignItems: "center" }}>
          {params.tlo && (
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/b/be/SV-Werder-Bremen-Logo.svg"
              alt="Werder Bremen"
              style={{
                width: "6vh",
                height: "6vh",
                objectFit: "contain",
                marginRight: "-25%",
                zIndex: 2,
              }}
            />
          )}

          {params.tlt && (
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg"
              alt="Borussia Dortmund"
              style={{
                width: "6vh",
                height: "6vh",
                objectFit: "contain",
              }}
            />
          )}
        </div>

        {/* Right side: Play logo */}
        <img
          src="/img/BILD_playbutton.svg"
          alt="Play"
          style={{ width: "6vh", height: "6vh", objectFit: "contain" }}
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

export default BundesligaEnhanced;
