import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    //Updater function: example, setCount(arrow func)
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  };
  const decrement = () => {
    setCount((c) => c - 1);
    setCount((c) => c - 1);
    setCount((c) => c - 1);
  };
  const reset = () => {
    setCount(0);
  };

  return (
    <div className="text-center space-y-3 ">
      <p className="text-7xl font-serif ">{count}</p>
      <button
        className="rounded-full p-2  bg-fuchsia-300 w-30 hover:bg-fuchsia-400 text-xl font-serif shadow"
        onClick={increment}
      >
        Increment
      </button>
      <button
        className="rounded-full p-2  bg-red-400 w-20 hover:bg-red-500 text-xl font-serif shadow"
        onClick={reset}
      >
        Reset
      </button>
      <button
        className="rounded-full p-2  bg-fuchsia-300 w-30 hover:bg-fuchsia-400 text-xl font-serif shadow"
        onClick={decrement}
      >
        Decrement
      </button>
    </div>
  );
}
export default Counter;
