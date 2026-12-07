import React from "react";

function LightSwitch(props) {
  function handleClick() {
    props.changeLight();
  }

  return (
    <button
      className={props.light ? "btn btn-dark mt-3" : "btn btn-light mt-3"}
      onClick={handleClick}
    >
      {props.light ? "Turn OFF" : "Turn ON"}
    </button>
  );
}

export default LightSwitch;