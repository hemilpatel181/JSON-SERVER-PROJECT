import AddTodo from "../components/AddTodo";
import TodoList from "../components/TodoList";

const Home = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-black via-slate-900 to-gray-900 px-4">
      
      <div className="w-full max-w-2xl backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-3xl shadow-[0_8px_32px_0_rgba(0,255,255,0.2)] p-8">
        
        <h1 className="text-4xl font-bold text-center text-cyan-300 mb-8">
          Todo App
        </h1>

        <AddTodo />
        <TodoList />
      </div>

    </div>
  );
};

export default Home;