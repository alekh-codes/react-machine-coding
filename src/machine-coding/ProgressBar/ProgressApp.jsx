import "./styles.css";
import { useState, useEffect } from "react";

const ProgressBar = ({ progress }) => {
  return (
    <div className="outer">
      <div
        className="inner"
        style={{
          width: `${progress}%`,
          color: progress < 3 ? "black" : "white",
        }}
        role="progressBar"
        aria-valuenow={progress}
        aria-valuemax="100"
        aria-valuemin="0"
      >
        {progress}%
      </div>
    </div>
  );
};

export default function ProgressApp() {
  const [prog, setProg] = useState(0);
  return (
    <div className="App">
      <h1>Progress Bar</h1>
      <label htmlFor="">Enter progress:</label>
      <input
        type="text"
        className="progressBox"
        onChange={(e) => setProg(e.target.value)}
      />
      <ProgressBar progress={prog} />
    </div>
  );
}
