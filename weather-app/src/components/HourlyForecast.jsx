import React from "react";
import "./HourlyForecast.css";
import { FaRegClock } from "react-icons/fa";
import {
  WiDayCloudy,
  WiDayCloudyHigh,
  WiNightAltCloudyWindy,
  WiNightAltCloudy,
  WiDayLightWind,
  WiDaySunny,
} from "react-icons/wi";

const forecastData = [
  { time: "14:00", temp: "24°C", icon: <WiDayCloudy /> },
  { time: "15:00", temp: "24°C", icon: <WiDayCloudy /> },
  { time: "16:00", temp: "24°C", icon: <WiDayCloudy /> },
  { time: "17:00", temp: "25°C", icon: <WiDaySunny /> },
  { time: "18:00", temp: "25°C", icon: <WiDayCloudyHigh /> },
  { time: "19:00", temp: "25°C", icon: <WiDaySunny /> },
  { time: "20:00", temp: "24°C", icon: <WiDayCloudy /> },
  { time: "21:00", temp: "23°C", icon: <WiDayLightWind /> },
  { time: "22:00", temp: "22°C", icon: <WiDayCloudy /> },
  { time: "23:00", temp: "21°C", icon: <WiDayCloudy /> },
  { time: "00:00", temp: "20°C", icon: <WiDayCloudy /> },
  { time: "01:00", temp: "35°C", icon: <WiNightAltCloudy /> },
  { time: "02:00", temp: "27°C", icon: <WiNightAltCloudyWindy /> },
];

const HourlyForecast = () => {
  return (
    <div className="hourly-container">
      <div className="hourly-header">
        <FaRegClock className="hourly-icon" />
        <h2 className="hourly-title">Hourly Forecast</h2>
      </div>

      <div className="forecast-scroll">
        <div className="forecast-track">
          {[...forecastData, ...forecastData].map((item, index) => (
            <div className="forecast-box" key={index}>
              <p className="forecast-time">{item.time}</p>
              <div className="forecast-icon">{item.icon}</div>
              <p className="forecast-temp">{item.temp}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;
