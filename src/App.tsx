import React from "react";
import { BundesligaEnhanced } from "./routes/bundesliga/BundesligaEnhanced";
import { BundesligaSpecial } from "./routes/bundesliga/BundesligaSpecial";
import { BildPlayEnhanced } from "./routes/play/BildPlayEnhanced";
import A  from "./routes/a/a";
import Aaa  from "./routes/aaa/AAA";
import Quad  from "./routes/quad/Quad";
import { useQueryParams } from "./hooks/useQueryParams";
import "./style.css";
import { Route, Routes } from "react-router-dom";

const App: React.FC = () => {
  const queryParams = useQueryParams();

  // Determine which template to render based on URL parameters
  const showBundesliga = !!(queryParams.tlo || queryParams.tlt);
  const showBildPlay = !!queryParams.emj;

  // Default: show both templates when no specific parameters are provided
  // const shouldShowBoth = !showBundesliga && !showBildPlay;

  return (
    <Routes>
      <Route
        path="/bundesliga"
        element={
          <div className="layout-wrapper">
            <BundesligaEnhanced
              params={queryParams}
              backgroundImageUrl="/img/background.webp"
            />
            <BundesligaSpecial
              params={queryParams}
              backgroundImageUrl="/img/background.webp"
              foregroundImageUrl="/img/background.webp"
            />
          </div>
        }
      />

      <Route
        path="/play"
        element={
          <div className="layout-wrapper">
            <BildPlayEnhanced
              params={queryParams}
              backgroundImageUrl="/img/background.webp"
            />
          </div>
        }
      />


      <Route
        path="/a"
        element={
          <div className="layout-wrapper">
            <A />
            
          </div>
        }
      />
            <Route
        path="/aaa"
        element={
          <div className="layout-wrapper">
            <Aaa />
            
          </div>
        }
      />
            <Route
        path="/Quad"
        element={
          <div className="layout-wrapper">
            <Quad />
            
          </div>
        }
      />
    </Routes>
  );
};

export default App;
