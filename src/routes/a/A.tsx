// import React from "react";
// import { useQueryParams, QueryParams } from "../../hooks/useQueryParams";
// import { CroppedBackground } from "../../components/CroppedBackGround.tsx";

// const FormatA: React.FC = () => {
//   const params: Partial<QueryParams> = useQueryParams();

//   return (
//     <div
//       style={{
//         position: "relative",
//         width: "656px",
//         height: "369px",
//         margin: "0 auto",
//         overflow: "hidden",
//         fontFamily: "'GothamCondBold', sans-serif",
//       }}
//     >
//       {/* Background Image */}
//       <CroppedBackground />

//       {/* Headline */}
//       {params.hl && (
//         <div
//           style={{
//             position: "absolute",
//             bottom: "2vh",
//             left: "2vh",
//             zIndex: 2,
//             maxWidth: "90%",
//           }}
//         >
//           {params.hl.split("\n").map((line, index) => (
//             <div
//               key={index}
//               style={{
//                 fontSize: "32px", // base, maps to <<s,m,l,xl>>
//                 fontWeight: "bold",
//                 lineHeight: "1.1",
//                 color: "#FFFFFF",
//               }}
//             >
//               {line}
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Subline */}
//       {params.sl && (
//         <div
//           style={{
//             position: "absolute",
//             bottom: "0.5vh",
//             left: "2vh",
//             zIndex: 2,
//             fontSize: "20px",
//             color: "#FFFFFF",
//           }}
//         >
//           {params.sl}
//         </div>
//       )}
//     </div>
//   );
// };
import React, { useRef, useState, useEffect } from "react";
import { useQueryParams, QueryParams } from "../../hooks/useQueryParams";
import { CroppedBackground } from "../../components/CroppedBackGround.tsx";

const FormatA: React.FC = () => {
  const params: Partial<QueryParams> = useQueryParams();

  const containerRef = useRef<HTMLDivElement>(null);
  const [containerHeight, setContainerHeight] = useState<number>(0);

  // Watch container size
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setContainerHeight(entry.contentRect.height);
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Native size & aspect for A
  const NATIVE_W = 656;
  const NATIVE_H = 369;
  const AR = NATIVE_W / NATIVE_H;

  // Headline size: scale relative to container height
  const headlinePx = params.hls || 52; // px value from query
  const headlineSize = containerHeight
    ? `${(headlinePx / NATIVE_H) * containerHeight}px`
    : `${(headlinePx / NATIVE_H) * 100}vh`; // fallback

  // Headline position
  const pos: React.CSSProperties = (() => {
    switch ((params.hlp || "bl").toLowerCase()) {
      case "bc":
        return { left: "50%", transform: "translateX(-50%)", bottom: "2vh" };
      case "br":
        return { right: "2vh", bottom: "2vh", textAlign: "right" };
      case "cc":
        return {
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        };
      case "bl":
      default:
        return { left: "2vh", bottom: "2vh" };
    }
  })();

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: `min(100vw, calc((100dvh - 20px) * ${AR}))`,
        aspectRatio: `${NATIVE_W} / ${NATIVE_H}`,
        height: "auto",
        margin: "0 auto",
        overflow: "hidden",
        fontFamily: "'GothamCondBold', sans-serif",
      }}
    >
      {/* Background */}
      <CroppedBackground editable={false} />

      {/* Headline */}
      {params.hl && (
        <div
          style={{
            position: "absolute",
            zIndex: 2,
            maxWidth: "96%",
            lineHeight: 1.08,
            fontWeight: "bold",
            color: "#FFFFFF",
            fontSize: headlineSize, // ✅ tied to container height
            ...pos,
          }}
        >
          {params.hl.split("\n").map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      )}

      {/* Subline */}
      {params.sl && (
        <div
          style={{
            position: "absolute",
            left: "2vh",
            bottom: "0.6vh",
            zIndex: 2,
            color: "#FFFFFF",
            fontSize: containerHeight
              ? `${(20 / NATIVE_H) * containerHeight}px`
              : "2.6vh",
            lineHeight: 1.1,
          }}
        >
          {params.sl}
        </div>
      )}

      {/* Info Badge */}
      {params.ibdg && (
        <div
          style={{
            position: "absolute",
            top: "2vh",
            right: "2vh",
            zIndex: 3,
            padding: "0.6vh 1vh",
            background: "#000000AA",
            color: "#FFFFFF",
            fontSize: containerHeight
              ? `${(16 / NATIVE_H) * containerHeight}px`
              : "2vh",
            borderRadius: "0.6vh",
          }}
        >
          {params.ibdg}
        </div>
      )}
    </div>
  );
};

export default FormatA;
