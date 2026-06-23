import React, { useState } from "react";

function UpdateObj() {
  const [car, setCar] = useState({
    year: 2024,
    make: "Ford",
    model: "Mustang",
  });

  function yearChange(e) {
    setCar(c=> ({ ...c, year: e.target.value }));
  }
  function makeChange(e) {
    setCar(c=>({...c, make: e.target.value}));
  }
  function modelChange(e) {
    setCar(c=>({...c, model:e.target.value}));
  }

  return (
    <div>
      <p>
        Your Fav Car is: {car.year} {car.make} {car.model}
      </p>
      <input
        className="border"
        type="number"
        value={car.year}
        onChange={yearChange}
      /> <br />
      <input
        className="border"
        type="text"
        value={car.make}
        onChange={makeChange}
      /> <br />
      <input
        className="border"
        type="text"
        value={car.model}
        onChange={modelChange}
      />
    </div>
  );
}
export default UpdateObj;
