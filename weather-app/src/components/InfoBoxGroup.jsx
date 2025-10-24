import React from "react";
import "./InfoBoxGroup.css";
import { WiHumidity, WiStrongWind, WiSunrise, WiSunset } from "react-icons/wi";

const InfoBoxGroup = () => {
  const infoData = [
    { label: "Humidity", value: "55%", icon: <WiHumidity className="info-icon" /> },
    { label: "Wind Speed", value: "13 km/h", icon: <WiStrongWind className="info-icon" /> },
    { label: "Sunrise", value: "17:06", icon: <WiSunrise className="info-icon" /> },
    { label: "Sunset", value: "07:10", icon: <WiSunset className="info-icon" /> },
  ];

  return (
    <div className="info-box-group">
      {infoData.map((item, index) => (
        <div className="info-box" key={index}>
          {item.icon}
          <div className="info-text">
            <p className="info-label">{item.label}</p>
            <p className="info-value">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InfoBoxGroup;
