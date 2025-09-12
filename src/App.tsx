import React from "react";
import BundesligaEnhanced from "./routes/bundesliga/BundesligaEnhanced";
import BundesligaSpecial from "./routes/bundesliga/BundesligaSpecial";
import BildPlayEnhanced from "./routes/play/BildPlayEnhanced";
import A from "./routes/a/A";
import Aaa from "./routes/aaa/AAA";
import Quad from "./routes/quad/Quad";
import { useQueryParams } from "./hooks/useQueryParams";
import "./style.css";
import { Route, Routes } from "react-router-dom";

const App: React.FC = () => {
  return (
    <Routes>
      <Route
        path="/bundesliga"
        element={
          <div className="layout-wrapper">
            <BundesligaEnhanced />
            <BundesligaSpecial />
          </div>
        }
      />
      <Route
        path="/play"
        element={
          <div className="layout-wrapper">
            <BildPlayEnhanced />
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
        path="/quad"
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
