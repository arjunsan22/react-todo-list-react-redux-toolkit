import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=5"
  );
  return await res.json();
});

// add todo (post)
export const addTodo = createAsyncThunk("todos/addTodo", async (newTodo) => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    body: JSON.stringify({
      title: newTodo.title,
      completed: false,
      userId: 1,
    }),
    headers: { "Content-Type": "application/json" },
  });
  return await res.json();
});

// delete todo(delete)

export const deleteTodo = createAsyncThunk("todos/deleteTodo", async (id) => {
  await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    method: "DELETE",
  });
  return id;
});

const todoSlice = createSlice({
  name: "todos",
  initialState: { todos: [], loading: false, error: null },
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
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.todos.unshift({
            ...action.payload,
            id:Date.now(),
        });
        console.log(action);
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        console.log(action.payload)
        state.todos = state.todos.filter((t) => t.id !== action.payload);
      });
  },
});

export default todoSlice.reducer;
