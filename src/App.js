import { useState } from "react";

function App() {
  const [expression, setExpression] = useState(""); // শুধু একটাই ডিসপ্লে রাখবো
  const [isError, setIsError] = useState(false);

  const inputNumber = (num) => {
    if (isError) {
      setExpression(String(num));
      setIsError(false);
    } else {
      setExpression((prev) => prev + String(num));
    }
  };

  const inputDecimal = () => {
    if (isError) return;
    setExpression((prev) => prev + ".");
  };

  const clearDisplay = () => {
    setExpression("");
    setIsError(false);
  };

  const handleOperator = (op) => {
    if (isError) return;
    setExpression((prev) => prev + op);
  };

  const calculate = () => {
    try {
      // eval দিয়ে expression calculate করা
      // ⚠️ নোট: প্রোডাকশনে eval এর পরিবর্তে mathjs ব্যবহার করা ভালো
      const result = eval(expression);
      setExpression(result.toString());
    } catch (e) {
      setExpression("Error");
      setIsError(true);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8 w-[400px]">
        {/* শুধু একটাই ডিসপ্লে */}
        <div className={`text-right text-4xl font-mono p-6 rounded-xl bg-white/20 shadow-inner ${isError ? "text-red-300" : "text-white"}`}>
          {expression || "0"}
        </div>

        <div className="grid grid-cols-4 gap-2 mt-6">
          <button onClick={clearDisplay} className="col-span-2 bg-gradient-to-r from-red-400 to-red-600 text-white font-bold py-3 rounded-xl shadow-lg hover:scale-105 transition">Clear</button>
          <button onClick={() => handleOperator("/")} className="bg-orange-500 text-white py-3 rounded-xl">÷</button>
          <button onClick={() => handleOperator("*")} className="bg-orange-500 text-white py-3 rounded-xl">×</button>

          {[7, 8, 9].map((n) => (
            <button key={n} onClick={() => inputNumber(n)} className="bg-white/30 text-white py-3 rounded-xl">{n}</button>
          ))}
          <button onClick={() => handleOperator("-")} className="bg-orange-500 text-white py-3 rounded-xl">−</button>

          {[4, 5, 6].map((n) => (
            <button key={n} onClick={() => inputNumber(n)} className="bg-white/30 text-white py-3 rounded-xl">{n}</button>
          ))}
          <button onClick={() => handleOperator("+")} className="bg-orange-500 text-white py-3 rounded-xl">+</button>

          {[1, 2, 3].map((n) => (
            <button key={n} onClick={() => inputNumber(n)} className="bg-white/30 text-white py-3 rounded-xl">{n}</button>
          ))}
          <button onClick={calculate} className="row-span-2 bg-green-500 text-white py-3 rounded-xl">=</button>

          <button onClick={() => inputNumber(0)} className="col-span-2 bg-white/30 text-white py-3 rounded-xl">0</button>
          <button onClick={inputDecimal} className="bg-white/30 text-white py-3 rounded-xl">.</button>
        </div>
      </div>
    </div>
  );
}

export default App;
