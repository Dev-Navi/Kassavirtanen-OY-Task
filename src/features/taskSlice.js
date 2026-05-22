import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchTasksAPI,
  createTaskAPI,
  updateTaskAPI,
  deleteTaskAPI,
} from "./taskAPI";

export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  fetchTasksAPI
);

export const createTask = createAsyncThunk(
  "tasks/createTask",
  createTaskAPI
);

export const updateTask = createAsyncThunk(
  "tasks/updateTask",
  updateTaskAPI
);

export const deleteTask = createAsyncThunk(
  "tasks/deleteTask",
  deleteTaskAPI
);

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })

      .addCase(createTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })

      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(
          (t) => t.id === action.payload.id
        );

        state.tasks[index] = action.payload;
      })

      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(
          (task) => task.id !== action.payload
        );
      });
  },
});

export default taskSlice.reducer;