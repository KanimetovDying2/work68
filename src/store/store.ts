import { configureStore } from "@reduxjs/toolkit";
import { slice } from "./taskSlice";

export const store = configureStore({
  reducer: {
    tasks: slice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
