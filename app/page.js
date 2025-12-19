"use client";
import { useState } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, task]);
    setTask("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
      
      {/* ===== HEADER ===== */}
      <header className="w-full px-8 py-4 bg-white shadow-sm flex justify-between items-center">
        <h1 className="text-xl font-bold text-Dark Green-600">
          BASIRA
        </h1>
        <p className="text-sm text-gray-500">
          Task Management System
        </p>
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <div className="flex justify-center items-center mt-20">
        <div className="bg-white p-6 rounded-xl shadow-lg w-96">
          
          <h2 className="text-2xl font-semibold mb-4 text-center text-gray-800">
            To-Do List
          </h2>

          {/* Input */}
          <div className="flex gap-2">
            <input
              className="border p-2 flex-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter task"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <button
              onClick={addTodo}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded transition"
            >
              Add
            </button>
          </div>

          {/* Todo List */}
          <ul className="mt-4">
            {todos.length === 0 && (
              <p className="text-center text-gray-400 mt-4">
                No tasks added yet
              </p>
            )}

            {todos.map((todo, index) => (
              <li
                key={index}
                className="flex justify-between items-center border-b py-2 text-gray-700"
              >
                {todo}
                <button
                  onClick={() => deleteTodo(index)}
                  className="text-red-400 hover:text-red-600 transition"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>

        </div>
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="text-center text-gray-400 text-sm mt-16">
        © 2025 Acme Corp. All rights reserved.
      </footer>

    </main>
  );
}