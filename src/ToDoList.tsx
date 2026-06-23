import React, { useState } from "react";

function ToDoList() {
  const [tasks, setTasks] = useState(["Eat Smth", "Learn Smth", "Do Work"]);
  const [newTasks, setNewTasks] = useState("");

  function inputChange(e) {
    setNewTasks(e.target.value);
  }
  function addTask() {
    if (newTasks.trim() !== "") {
      setTasks((tasks) => [...tasks, newTasks]);
      setNewTasks("");
    }
  }
  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }
  function moveTaskUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index - 1]] = 
      [updatedTasks[index - 1], updatedTasks[index]];
        setTasks(updatedTasks)
    }
  }
  function moveTaskDown(index) {
        if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = 
      [updatedTasks[index + 1], updatedTasks[index]];
        setTasks(updatedTasks);
    }
  }

  return (
    <div className="p-10 text-center space-y-4  justify-items-center ">
      <p className="text-4xl font-serif">To-Do-List</p>
      <div className="">
        <input
          type="text"
          placeholder="Enter a task..."
          value={newTasks}
          onChange={inputChange}
          className="border p-2 rounded border-gray-400"
        />
        <button
          className="rounded-full p-2  bg-rose-300 w-30 hover:bg-rose-400 text-xl font-serif shadow transition-colors"
          onClick={addTask}
        >
          Add
        </button>
      </div>
      <div className="space-y-5 p-4 ">
        {tasks.map((task, index) => (
          <li key={index}>
            <p className="text-3xl border rounded  border-blue-400 bg-blue-300 items-center justify-between flex  font-semibold">
              {task}
              <button
                onClick={() => deleteTask(index)}
                className=" p-2 rounded bg-red-500 w-30 hover:bg-red-600 text-lg font-serif shadow transition-colors"
              >
                Delete
              </button>
              <button
                onClick={() => moveTaskUp(index)}
                className=" p-2 rounded-full bg-fuchsia-300 hover:bg-fuchsia-400 text-lg font-serif shadow transition-colors"
              >
                👆
              </button>
              <button
                onClick={() => moveTaskDown(index)}
                className=" p-2 rounded-full bg-fuchsia-300 hover:bg-fuchsia-400 text-lg font-serif shadow transition-colors "
              >
                👇
              </button>
            </p>
          </li>
        ))}
      </div>
    </div>
  );
}

export default ToDoList;
