import { decrement, increment } from "./Store/Slices/Counter/counterSlice";
import { useSelector, useDispatch } from "react-redux";

function App() {
  const count = useSelector((state) => state.counterSlice.value);
  const dispatch = useDispatch();
  return (
    <>
      <h1>Count : {count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
    </>
  );
}

export default App;
