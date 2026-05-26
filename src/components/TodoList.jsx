import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos } from "../redux/todoSlice";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const dispatch = useDispatch();

  const { todos, loading } = useSelector((state) => state.todos);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <div className="space-y-4">
      {loading ? (
        <p className="text-center text-white text-lg">
          Loading...
        </p>
      ) : todos.length > 0 ? (
        todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))
      ) : (
        <p className="text-center text-gray-300">
          No Todos Found
        </p>
      )}
    </div>
  );
};

export default TodoList;