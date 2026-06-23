import { useState } from "react";

function UpdatingArray() {
  const [food, setFood] = useState(["Banana", "Apple"]);

  function addFood() {
    const newFood = document.getElementById("addfood")?.value;
    document.getElementById("addfood").value = "";
    setFood((f) => [...f, newFood]);
  }
  function removeFood(index) {
    setFood(food.filter((_, i) => i !== index));
  }

  return (
    <div>
      <p className="text-4xl">List of food:</p>
      <ul>
        {food.map((food, index) => (
          <li key={index} onClick={() => removeFood(index)}>
            {food}
          </li>
        ))}
      </ul>
      <input
        type="text"
        id="addfood"
        placeholder="Enter food name"
        className="border"
      />
      <button
        className="rounded-full p-2  bg-fuchsia-300 w-30 hover:bg-fuchsia-400 text-xl font-serif shadow"
        onClick={addFood}
      >
        Add Food
      </button>
    </div>
  );
}

export default UpdatingArray;
