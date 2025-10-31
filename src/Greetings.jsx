import React from "react";

function wordFor(lang) {
  switch ((lang || "").toLowerCase()) {
    case "de":
      return "Hallo";
    case "fr":
      return "Bonjour";
    case "es":
      return "Hola";
    case "fi":
      return "Hei";
    case "en":
    default:
      return "Hello";
  }
}

export default function Greetings({ lang = "en", children }) {
  return <div className="greetings">{wordFor(lang)} {children}</div>;
}
