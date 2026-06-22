import { createSlice } from "@reduxjs/toolkit";
import type { TaskState } from "../types/types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosApi from "../api/axiosApi";

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
};

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const response = await axiosApi.get("/tasks.json");
  return response.data;
});

export const updateTaskStatus = createAsyncThunk(
  "tasks/updateTaskStatus",
  async ({ id, completed }: { id: string; completed: boolean }, thunkAPI) => {
    await axiosApi.patch(`/tasks/${id}.json`, { completed: !completed });
    await thunkAPI.dispatch(fetchTasks());
  },
);

export const createTask = createAsyncThunk(
  "tasks/createTask",
  async ({ title }: { title: string }, thunkAPI) => {
    await axiosApi.post("/tasks.json", { title, completed: false });
    await thunkAPI.dispatch(fetchTasks());
  },
);

export const deleteTask = createAsyncThunk(
  "tasks/deleteTask",
  async ({ id }: { id: string }, thunkAPI) => {
    await axiosApi.delete(`/tasks/${id}.json`);
    await thunkAPI.dispatch(fetchTasks());
  },
);

export const slice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(fetchTasks.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchTasks.fulfilled, (state, action) => {
      state.loading = false;
      state.error = null;

      if (action.payload) {
        state.tasks = Object.keys(action.payload).map((key) => ({
          id: key,
          ...action.payload[key],
        }));
      } else {
        state.tasks = [];
      }
    });
    builder.addCase(fetchTasks.rejected, (state, action) => {
      state.loading = false;
      state.error =
        action.error.message || "Warning! Error with loading (fetch)";
    });
  },
});
