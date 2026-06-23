import React, { useState, useEffect } from "react";

function ComponentEffect() {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  useEffect(() => {
    window.addEventListener("resize", resize);
    console.log("EVENT LISTENER ADDED");
    return () => {
      window.removeEventListener("resize", resize);
      console.log("EVENT LISTENER REMOVED");
    };
  }, []);

  useEffect(() => {
    document.title = `Size: ${width}x${height}`;
  }, [width, height]);

  function resize() {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  }

  return (
    <>
      <p>Wndow Width: {width}px</p>
      <p>Window Height: {height}px</p>
    </>
  );
}

export default ComponentEffect;
