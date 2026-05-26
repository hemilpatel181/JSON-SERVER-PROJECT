import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/axios";

export const fetchTodos = createAsyncThunk(
  "todos/fetchTodos",
  async () => {
    const response = await API.get("/todos");
    return response.data;
  }
);

export const addTodo = createAsyncThunk(
  "todos/addTodo",
  async (todo) => {
    const response = await API.post("/todos", todo);
    return response.data;
  }
);

export const deleteTodo = createAsyncThunk(
  "todos/deleteTodo",
  async (id) => {
    await API.delete(`/todos/${id}`);
    return id;
  }
);

export const toggleTodo = createAsyncThunk(
  "todos/toggleTodo",
  async (todo) => {
    const response = await API.put(`/todos/${todo.id}`, {
      ...todo,
      completed: !todo.completed,
    });

    return response.data;
  }
);

const todoSlice = createSlice({
  name: "todos",

  initialState: {
    todos: [],
    loading: false,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
      })

      .addCase(addTodo.fulfilled, (state, action) => {
        state.todos.push(action.payload);
      })

      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.todos = state.todos.filter(
          (todo) => todo.id !== action.payload
        );
      })

      .addCase(toggleTodo.fulfilled, (state, action) => {
        const index = state.todos.findIndex(
          (todo) => todo.id === action.payload.id
        );

        state.todos[index] = action.payload;
      });
  },
});

export default todoSlice.reducer;