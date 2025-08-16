import { useState } from "react";

function App() {
  const [display, setDisplay] = useState("0");
  const [prevValue, setPrevValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [memory, setMemory] = useState(0);
  const [isError, setIsError] = useState(false);

  const inputNumber = (num) => {
    if (isError) {
      setDisplay(String(num));
      setIsError(false);
    } else {
      setDisplay(display === "0" ? String(num) : display + num);
    }
  };

  const inputDecimal = () => {
    if (isError) return;
    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const clearDisplay = () => {
    setDisplay("0");
    setPrevValue(null);
    setOperator(null);
    setIsError(false);
  };

  const handleOperator = (op) => {
    if (isError) return;
    if (display !== "0") {
      setPrevValue(parseFloat(display));
      setDisplay("0");
      setOperator(op);
    }
  };

  const calculate = () => {
    if (isError || prevValue === null || operator === null) return;
    const current = parseFloat(display);
    let result = prevValue;

    try {
      switch (operator) {
        case "+":
          result += current;
          break;
        case "-":
          result -= current;
          break;
        case "*":
          result *= current;
          break;
        case "/":
          if (current === 0) throw new Error("Divide by zero");
          result /= current;
          break;
        default:
          break;
      }
      setDisplay(Number.isFinite(result) ? result.toFixed(8).replace(/\.?0+$/, "") : "Error");
      setPrevValue(null);
      setOperator(null);
      setIsError(!Number.isFinite(result));
    } catch (error) {
      setDisplay("Error");
      setIsError(true);
    }
  };

  const handleScientific = (func) => {
    if (isError) return;
    const current = parseFloat(display);
    let result;
    try {
      switch (func) {
        case "sqrt":
          if (current < 0) throw new Error("Invalid input");
          result = Math.sqrt(current);
          break;
        case "percent":
          result = current / 100;
          break;
        case "invert":
          if (current === 0) throw new Error("Divide by zero");
          result = 1 / current;
          break;
        default:
          return;
      }
      setDisplay(Number.isFinite(result) ? result.toFixed(8).replace(/\.?0+$/, "") : "Error");
      setIsError(!Number.isFinite(result));
    } catch (error) {
      setDisplay("Error");
      setIsError(true);
    }
  };

  const handleMemory = (action) => {
    if (isError) return;
    const current = parseFloat(display);
    switch (action) {
      case "store":
        setMemory(current);
        break;
      case "recall":
        setDisplay(Number.isFinite(memory) ? memory.toFixed(8).replace(/\.?0+$/, "") : "0");
        break;
      case "clear":
        setMemory(0);
        break;
      default:
        break;
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8 w-[400px]">
        <div className="mb-6">
          <div
            className={`text-right text-4xl font-mono p-6 rounded-xl bg-white/20 text-white shadow-inner ${
              isError ? "text-red-400" : "text-white"
            }`}
          >
            {display}
          </div>
        </div>
        <div className="grid grid-cols-5 gap-2">
          <button
            onClick={clearDisplay}
            className="col-span-2 bg-gradient-to-r from-red-400 to-red-600 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            Clear
          </button>
          <button
            onClick={() => handleMemory("store")}
            className="bg-gradient-to-r from-blue-400 to-blue-600 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            MS
          </button>
          <button
            onClick={() => handleMemory("recall")}
            className="bg-gradient-to-r from-blue-400 to-blue-600 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            MR
          </button>
          <button
            onClick={() => handleMemory("clear")}
            className="bg-gradient-to-r from-blue-400 to-blue-600 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            MC
          </button>

          {[7, 8, 9].map((n) => (
            <button
              key={n}
              onClick={() => inputNumber(n)}
              className="bg-white/30 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-white/40 hover:scale-105 transition"
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => handleOperator("/")}
            className="bg-gradient-to-r from-orange-400 to-orange-600 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            ÷
          </button>
          <button
            onClick={() => handleScientific("sqrt")}
            className="bg-gradient-to-r from-purple-400 to-purple-600 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            √
          </button>

          {[4, 5, 6].map((n) => (
            <button
              key={n}
              onClick={() => inputNumber(n)}
              className="bg-white/30 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-white/40 hover:scale-105 transition"
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => handleOperator("*")}
            className="bg-gradient-to-r from-orange-400 to-orange-600 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            ×
          </button>
          <button
            onClick={() => handleScientific("percent")}
            className="bg-gradient-to-r from-purple-400 to-purple-600 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            %
          </button>

          {[1, 2, 3].map((n) => (
            <button
              key={n}
              onClick={() => inputNumber(n)}
              className="bg-white/30 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-white/40 hover:scale-105 transition"
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => handleOperator("-")}
            className="bg-gradient-to-r from-orange-400 to-orange-600 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            −
          </button>
          <button
            onClick={() => handleScientific("invert")}
            className="bg-gradient-to-r from-purple-400 to-purple-600 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            1/x
          </button>

          <button
            onClick={() => inputNumber(0)}
            className="bg-white/30 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-white/40 hover:scale-105 transition"
          >
            0
          </button>
          <button
            onClick={inputDecimal}
            className="bg-white/30 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-white/40 hover:scale-105 transition"
          >
            .
          </button>
          <button
            onClick={calculate}
            className="bg-gradient-to-r from-green-400 to-green-600 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            =
          </button>
          <button
            onClick={() => handleOperator("+")}
            className="bg-gradient-to-r from-orange-400 to-orange-600 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
