import { useDispatch } from "react-redux";
import { deleteTodo, toggleTodo } from "../redux/todoSlice";

import { FaCheck, FaTrash } from "react-icons/fa";

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();

  return (
    <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-5 shadow-lg flex justify-between items-center">
      <h2
        className={`text-lg font-medium text-white ${
          todo.completed
            ? "line-through text-gray-400"
            : ""
        }`}
      >
        {todo.title}
      </h2>

      <div className="flex gap-3">
        <button
          onClick={() => dispatch(toggleTodo(todo))}
          className="w-10 h-10 rounded-full bg-green-500 hover:bg-green-600 transition duration-300 flex justify-center items-center text-white shadow-md"
        >
          <FaCheck />
        </button>

        <button
          onClick={() => dispatch(deleteTodo(todo.id))}
          className="w-10 h-10 rounded-full bg-red-500 hover:bg-red-600 transition duration-300 flex justify-center items-center text-white shadow-md"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;