import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (val) => {
    setInput(input + val);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
     
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="App">
      <h1>React Calculator</h1>
      <input type="text" value={input} readOnly />
      <div className="buttons">
        {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+"].map((btn) => (
          <button
            key={btn}
            onClick={() => btn === "=" ? handleCalculate() : handleClick(btn)}
          >
            {btn}
          </button>
        ))}
        <button onClick={handleClear} className="clear">Clear</button>
      </div>
    </div>
  );
}

export default App;
