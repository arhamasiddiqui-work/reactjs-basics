import React, { useState, useEffect } from "react";

function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalTime = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalTime);
    };
  }, []);

  function formatTime() {
    let hours = time.getHours();
    const minute = time.getMinutes();
    const second = time.getSeconds();
    const meridiem = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    return `${remZero(hours)}:${remZero(minute)}:${remZero(second)} ${meridiem}`;
  }

  function remZero(number) {
    return (number < 10 ? "0" : "") + number;
  }

  return (
    <div className=" bg-[url(/Cute-card-component.jpg)] bg-cover h-screen bg-no-repeat bg-center bg-fixed">
      <div className="items-center flex justify-center flex-col h-150 ">
        <p className="text-7xl font-mono text-white font-bold shadow-2xl backdrop-blur-xl p-2 rounded ">
          {formatTime()}
        </p>
      </div>
    </div>
  );
}
export default DigitalClock;
