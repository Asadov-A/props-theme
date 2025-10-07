import React from "react";
import "./Sect2-card.css";

function sect2Card(infoProps) {
  return (
    <div className="infoCard">
      <img className="info-img" src={infoProps.infoImg} alt="" />
      <h3 className="info-name">{infoProps.infoName}</h3>
      <p className="info-desc">{infoProps.infoDesc}</p>
      {infoProps.children}
    </div>
  );
}

export default sect2Card;
