import React, { useState } from "react";

function ColorPicker() {
  const [color, setColor] = useState("#FFFFFF");

  function colorChange(e) {
    setColor(e.target.value);
  }

  return (
    <div className="  flex-col text-center  p-5 justify-items-center">
      <p className="text-4xl font-serif">Color Picker</p>
      <div className="text-2xl w-60 p-2 h-50 rounded-2xl border-gray-400 border shadow-xl flex justify-center items-center" style={{ backgroundColor: color }}>
        <p>Selected Color: {color}</p>
      </div>
      <label className="">Select a Color: </label>
      <br />
      <input className="border rounded border-gray-300 shadow-gray-400 shadow " type="color" value={color} onChange={colorChange} />
    </div>
  );
}
export default ColorPicker;
