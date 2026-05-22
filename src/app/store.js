import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "../features/taskSlice";
import taskMiddleware from "../features/taskMiddleware";

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(taskMiddleware),
});