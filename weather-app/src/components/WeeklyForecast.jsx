import React from "react";
import "./WeeklyForecast.css";
import { FaRegCalendarAlt } from "react-icons/fa";
import {
  WiCloudy,
  WiRain,
  WiDaySunny,
  WiDayFog,
  WiThunderstorm,
  WiSnow,
  WiNightClear,
} from "react-icons/wi";

const weeklyData = [
  { day: "Monday", icon: <WiCloudy />, label: "Cloudy", temp: "26°C → 16°C" },
  { day: "Tuesday", icon: <WiRain />, label: "Rain", temp: "24°C → 17°C" },
  {
    day: "Wednesday",
    icon: <WiDaySunny />,
    label: "Sunny",
    temp: "28°C → 18°C",
  },
  { day: "Thursday", icon: <WiDayFog />, label: "Fog", temp: "25°C → 15°C" },
  {
    day: "Friday",
    icon: <WiThunderstorm />,
    label: "Thunderstorm",
    temp: "22°C → 14°C",
  },
  { day: "Saturday", icon: <WiSnow />, label: "Snow", temp: "19°C → 10°C" },
  {
    day: "Sunday",
    icon: <WiNightClear />,
    label: "Clear Night",
    temp: "23°C → 13°C",
  },
];

const WeeklyForecast = () => {
  return (
    <div className="weekly-container">
      <div className="weekly-header">
        <FaRegCalendarAlt className="weekly-icon" />
        <h2 className="weekly-title">7-Day Forecast</h2>
      </div>
      <div className="weekly-rows">
        {weeklyData.map((item, index) => {
          const [minTemp, maxTemp] = item.temp.split("→").map((t) => t.trim());
          return (
            <div className="weekly-row" key={index}>
              <span className="weekly-day">{item.day}</span>
              <div className="weekly-weather">
                <span className="weather-icon">{item.icon}</span>
                <span className="weather-label">{item.label}</span>
              </div>
              <div className="weekly-temp">
                <div className="temp-scale-labels">
                  <span className="temp-min">{minTemp}</span>
                  <span className="temp-max">{maxTemp}</span>
                </div>
                <div className="temp-scale"></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeeklyForecast;
