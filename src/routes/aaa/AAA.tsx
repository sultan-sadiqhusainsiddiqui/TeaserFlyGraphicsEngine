
// import React from "react";
// import { useQueryParams, QueryParams } from "../../hooks/useQueryParams";
// import { CroppedBackground } from "../../components/CroppedBackGround.tsx";

// const FormatAAA: React.FC = () => {
//   const params: Partial<QueryParams> = useQueryParams();

//   return (
//     <div
//       style={{
//         position: "relative",
//         width: "992px",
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
//                 fontSize: "32px",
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

//       {/* Info Badge */}
//       {params.ibdg && (
//         <div
//           style={{
//             position: "absolute",
//             top: "2vh",
//             right: "2vh",
//             padding: "0.5vh 1vh",
//             backgroundColor: "#000000AA",
//             color: "#FFFFFF",
//             fontSize: "16px",
//             borderRadius: "4px",
//             zIndex: 3,
//           }}
//         >
//           {params.ibdg}
//         </div>
//       )}
//     </div>
//   );
// };

// export default FormatAAA;

import React, { useRef, useState, useEffect } from "react";
import { useQueryParams, QueryParams } from "../../hooks/useQueryParams";
import { CroppedBackground } from "../../components/CroppedBackGround.tsx";

const FormatAAA: React.FC = () => {
  const params: Partial<QueryParams> = useQueryParams();

  const containerRef = useRef<HTMLDivElement>(null);
  const [containerHeight, setContainerHeight] = useState<number>(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setContainerHeight(entry.contentRect.height);
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Native size & aspect for AAA
  const NATIVE_W = 992;
  const NATIVE_H = 369;
  const AR = NATIVE_W / NATIVE_H;

  const headlinePx = params.hls || 52;
  const headlineSize = containerHeight
    ? `${(headlinePx / NATIVE_H) * containerHeight}px`
    : `${(headlinePx / NATIVE_H) * 100}vh`;

  const pos: React.CSSProperties = (() => {
    switch ((params.hlp || "bl").toLowerCase()) {
      case "bc": return { left: "50%", transform: "translateX(-50%)", bottom: "2vh" };
      case "br": return { right: "2vh", bottom: "2vh", textAlign: "right" };
      case "cc": return { left: "50%", top: "50%", transform: "translate(-50%, -50%)", textAlign: "center" };
      case "bl":
      default:   return { left: "2vh", bottom: "2vh" };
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
      <CroppedBackground editable={false} />

      {params.hl && (
        <div style={{ position: "absolute", zIndex: 2, maxWidth: "96%", lineHeight: 1.08, fontWeight: "bold", color: "#FFFFFF", fontSize: headlineSize, ...pos }}>
          {params.hl.split("\n").map((line, i) => <div key={i}>{line}</div>)}
        </div>
      )}

      {params.sl && (
        <div
          style={{
            position: "absolute",
            left: "2vh",
            bottom: "0.6vh",
            zIndex: 2,
            color: "#FFFFFF",
            fontSize: containerHeight ? `${(20 / NATIVE_H) * containerHeight}px` : "2.6vh",
            lineHeight: 1.1,
          }}
        >
          {params.sl}
        </div>
      )}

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
            fontSize: containerHeight ? `${(16 / NATIVE_H) * containerHeight}px` : "2vh",
            borderRadius: "0.6vh",
          }}
        >
          {params.ibdg}
        </div>
      )}
    </div>
  );
};

export default FormatAAA;
