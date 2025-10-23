import React, { useState } from "react";
import "./App.css";


const BUTTONS = [
  { id: "7", label: "7", text: "Being Coachable" },
  { id: "8", label: "8", text: "Doing A Little Extra" },
  { id: "9", label: "9", text: "Being Prepared" },

  { id: "4", label: "4", text: "Having A Positive Attitude" },
  { id: "5", label: "5", text: "Being Passionate" },
  { id: "6", label: "6", text: "Using Good Body Language" },

  { id: "1", label: "1", text: "Being On Time" },
  { id: "2", label: "2", text: "Making An Effort" },
  { id: "3", label: "3", text: "Being High Energy" },

  { id: "NAME", label: "NAME", text: "Amaro Juno Alonzo" },
  { id: "0", label: "0", text: "Having A Strong Work Ethic" },
  { id: "SUBJ", label: "SUBJ", text: "C-PCIT9" },
];

function Display({ value }) {
  return (
    <input
      className="display"
      type="text"
      value={value}
      disabled
    />
  );
}

function Button({ label, className = "C-PCIT9", onClick }) {
  return (
    <button className={className} onClick={onClick}>
      {label}
    </button>
  );
}

export default function App() {
  const [display, setDisplay] = useState("10 Things That Require Zero Talent");

  const handleButtonClick = (id) => {
    const button = BUTTONS.find((btn) => btn.id === id);
    if (button) {
      setDisplay(button.text);
    }
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1 className="header">Amaro Juno Alonzo - IT3A</h1>
        <Display value={display} />
        <div className="buttons">
          <Button label="7" onClick={() => handleButtonClick("7")} />
          <Button label="8" onClick={() => handleButtonClick("8")} />
          <Button label="9" onClick={() => handleButtonClick("9")} />

          <Button label="4" onClick={() => handleButtonClick("4")} />
          <Button label="5" onClick={() => handleButtonClick("5")} />
          <Button label="6" onClick={() => handleButtonClick("6")} />

          <Button label="1" onClick={() => handleButtonClick("1")} />
          <Button label="2" onClick={() => handleButtonClick("2")} />
          <Button label="3" onClick={() => handleButtonClick("3")} />

          <Button label="NAME" onClick={() => handleButtonClick("NAME")} />
          <Button label="0" onClick={() => handleButtonClick("0")} />
          <Button label="SUBJ" onClick={() => handleButtonClick("SUBJ")} />
        </div>
      </div>
    </div>
  );
}