import React from "react";
import WeatherHeader from "./components/WeatherHeader";
import InfoBoxGroup from "./components/InfoBoxGroup";
import HourlyForecast from "./components/HourlyForecast";
import "./App.css";
import WeeklyForecast from "./components/WeeklyForecast";

const App = () => {
  return (
    <>
      <h1 className="top">WeatherWise</h1>
      <div className="main-layout">
        <div className="top-section">
          <WeatherHeader />
          <InfoBoxGroup />
        </div>
        <HourlyForecast />
        <WeeklyForecast />
      </div>
    </>
  );
};

export default App;
