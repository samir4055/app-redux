"use client";

import { addTodo } from "@/features/todo/todoSlice";
import React, { useState } from "react";
import { useDispatch } from "react-redux";

const AddTodo = () => {
  const [inputValue, setInputValue] = useState("");

  const dispatch = useDispatch();

  const handleSubmit = (e: any) => {
    e.preventDefault();
    dispatch(addTodo(inputValue));
    setInputValue("");
  };

  const handleChange = (e: any) => {
    setInputValue(e.target.value);
  };

  return (
    <div className="p-4">
      <form className="flex" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your todo"
          className="border border-gray-300 rounded-l px-4 py-2 focus:outline-none w-full text-slate-900"
          onChange={handleChange}
          value={inputValue}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white rounded-r px-4 py-2 ml-1"
        >
          Add
        </button>
      </form>
    </div>
  );
};

export default AddTodo;
