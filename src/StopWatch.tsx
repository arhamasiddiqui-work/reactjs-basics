import React, { useState, useEffect, useRef } from "react";

function StopWatch() {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(0);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTimeRef.current);
      }, 10);
    }

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  function start() {
    setIsRunning(true);
    startTimeRef.current = Date.now() - elapsedTime;
  }
  function stop() {
    setIsRunning(false);
  }
  function reset() {
    setElapsedTime(0);
    setIsRunning(false);
  }
  function formatTime() {
    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    let second = Math.floor((elapsedTime / 1000) % 60);
    let millisecond = Math.floor((elapsedTime % 1000) / 10);

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    second = String(second).padStart(2, "0");
    millisecond = String(millisecond).padStart(2, "0");

    return `${minutes}:${second}:${millisecond}`;
  }

  return (
    <div className=" m-3 p-3 w-fit  border-4 rounded-2xl space-y-5 bg-fuchsia-200">
      <p className="text-7xl justify-center flex font-mono   ">
        {formatTime()}
      </p>
      <div className="gap-2 flex">
        <button
          className="rounded-full p-2  bg-rose-300 w-30 hover:bg-rose-400 text-xl font-serif shadow transition-colors cursor-pointer"
          onClick={start}
        >
          Start
        </button>
        <button
          className="rounded-full p-2  bg-rose-300 w-30 hover:bg-rose-400 text-xl font-serif shadow transition-colors cursor-pointer"
          onClick={stop}
        >
          Stop
        </button>
        <button
          className="rounded-full p-2  bg-red-400 w-30 hover:bg-red-500 text-xl font-serif shadow transition-colors cursor-pointer"
          onClick={reset}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
export default StopWatch;
