import React from "react";
import "./WeatherHeader.css";
import { WiDayCloudy, WiDaySunny } from "react-icons/wi";

const WeatherHeader = () => {
  return (
    <div className="weather-box">
      <div className="weather-container">
        {/* Left Section */}
        <div className="weather-left">
          <div className="top-left">
            <h1 className="location">Sunnyville</h1>
            <p className="date">Wednesday, May 24</p>
          </div>
          <div className="bottom-left">
            <WiDayCloudy className="weather-icon" />
            <div>
              <h2 className="temperature">23°C</h2>
              <p className="condition">Few Clouds</p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="weather-right">
          <div className="outlook-block">
            <div className="outlook-heading">
              <WiDaySunny className="outlook-icon" />
              <h3 className="outlook-title">Today's Outlook</h3>
            </div> 
            <p className="outlook-text">
              "A beautiful sunny day, perfect for a walk in the park. Expect
              clear skies and a gentle breeze throughout the day."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherHeader;
