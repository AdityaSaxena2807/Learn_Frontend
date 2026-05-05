import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [calc, setCalc] = useState(0);

  const handleClick = () => {
    setCount((count) => count + 1);
  };
  useEffect(() => {
    count > 0 && setCalc((calc) => count*3);
  }, [count]);
  return (
    <>
      <button onClick={handleClick}>+</button>
      <div>count = {count}</div>
      <div>calculation ={calc}</div>
    </>
  );
}

export default App;
