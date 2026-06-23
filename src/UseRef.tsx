import React, { useState, useEffect, useRef } from "react";

function UseRefWorking() {
  const inputRef1 = useRef(null);

  const inputRef2 = useRef(null);

  useEffect(() => {
    console.log("COMPONENET RENDERED");
  });

  function click1() {
    inputRef1.current.focus();
    inputRef1.current.style.backgroundColor = "pink";
    inputRef2.current.style.backgroundColor = "";

  }
  function click2() {
    inputRef2.current.focus();
    inputRef2.current.style.backgroundColor = "purple";
    inputRef1.current.style.backgroundColor = "";

  }

  return (
    <div>
      <button
        onClick={click1}
        className="rounded-full p-2  bg-rose-300 w-30 hover:bg-rose-400 text-xl font-serif shadow transition-colors"
      >
        Click Me 1
      </button>
      <input type="text" ref={inputRef1} className="border" />

      <button
        onClick={click2}
        className="rounded-full p-2  bg-purple-300 w-30 hover:bg-purple-400 text-xl font-serif shadow transition-colors"
      >
        Click Me 2
      </button>
      <input type="text" ref={inputRef2} className="border" />
    </div>
  );
}
export default UseRefWorking;
