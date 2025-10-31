import React from "react";
import visa from "./assets/images/visa.png";
import master from "./assets/images/master-card.svg";

function pad2(n) {
  return n.toString().padStart(2, "0");
}

export default function CreditCard({
  type,
  number,
  expirationMonth,
  expirationYear,
  bank,
  owner,
  bgColor,
  color,
}) {
  const last4 = number.slice(-4);
  const logo = type.toLowerCase().includes("master") ? master : visa;

  return (
    <div className="credit-card" style={{ backgroundColor: bgColor, color }}>
      <img className="cc-logo" src={logo} alt={type} />   {/* ← using master here */}
      <div className="cc-number">
        •••• •••• •••• {last4}
      </div>
      <div>
        Expires {pad2(expirationMonth)}/{String(expirationYear).slice(-2)} {bank}
      </div>
      <div>{owner}</div>
    </div>
  );
}
