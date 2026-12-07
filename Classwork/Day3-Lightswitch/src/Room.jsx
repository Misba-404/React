import React, { useState } from "react";
import LightSwitch from "./LightSwitch";

function Room() {
  const [light, setLight] = useState(false);

  function changeLight() {
    setLight(!light);
  }

  return (
    <div
      className={`text-center p-5 vh-100 ${
        light ? "bg-light text-dark" : "bg-dark text-white"
      }`}
    >
      <h2 className={light ? "text-dark" : "text-white"}>
        {light ? "The room is bright" : "The room is dark"}
      </h2>

      <LightSwitch light={light} changeLight={changeLight} />
    </div>
  );
}

export default Room;