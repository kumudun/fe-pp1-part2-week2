import React from "react";

function toHex(n) {
  return Number(n).toString(16).padStart(2, "0");
}

export default function BoxColor({ r = 0, g = 0, b = 0 }) {
  const rgb = `rgb(${r},${g},${b})`;
  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

  // Choose readable text color automatically
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  const textColor = brightness > 140 ? "#000" : "#fff";

  const style = {
    backgroundColor: rgb,
    color: textColor,
  };

  return (
    <div className="box-color" style={style}>
      <div>{rgb}</div>
      <div>{hex}</div>
    </div>
  );
}
