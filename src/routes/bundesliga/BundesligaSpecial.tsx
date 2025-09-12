import React from "react";
import { useQueryParams, QueryParams } from "../../hooks/useQueryParams";
import { CroppedBackground } from "../../components/CroppedBackGround.tsx";

const BundesligaSpecial: React.FC = () => {
  const params: Partial<QueryParams> = useQueryParams();

  const Styles = {
    1: { headline: "#FFFFFF", background: "#0B9D5E" },
    2: { headline: "#0B9D5E", background: "#FFFFFF" },
    3: { headline: "#FFFFFF", background: "#DD0000" },
    4: { headline: "#DD0000", background: "#FFFFFF" },
  };

  const ix = params.ix || 0;
  const iy = params.iy || 0;
  const iz = params.iz || 1;
  const ir = params.ir || 0;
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
      {/* Background with cropping & blur */}
      <div
        style={{
          filter: "blur(45px) brightness(0.9)",
          transform: "scale(1.4)",
          border: "4px solid black",
        }}
      >
        <CroppedBackground
          style={{
            filter: "blur(3vh) brightness(0.8)",
            transform: "scale(1.4)",
          }}
        />
      </div>

      {/* Foreground centered image */}

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1,
        }}
      >
        <img
          src={"/img/background.webp"}
          alt="Main"
          style={{
            height: "85%",
            width: "90%",
            objectFit: "contain",
            borderRadius: "1vh",
            transform: `translate(${ix}px, ${iy}px) scale(${iz}) rotate(${ir}deg)`,
          }}
        />
      </div>

      {/* Logos Row */}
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
              style={{ width: "6vh", height: "6vh", objectFit: "contain" }}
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

export default BundesligaSpecial;
