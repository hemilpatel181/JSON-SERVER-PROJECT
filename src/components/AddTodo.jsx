import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../redux/todoSlice";

const AddTodo = () => {
  const [title, setTitle] = useState("");

  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    dispatch(
      addTodo({
        title,
        completed: false,
      })
    );

    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
      <input
        type="text"
        placeholder="Enter your task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-cyan-400"
      />

      <button className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-600 transition duration-300 text-white font-semibold shadow-lg">
        Add
      </button>
    </form>
  );
};

export default AddTodo;