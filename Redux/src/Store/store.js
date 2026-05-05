import { configureStore } from "@reduxjs/toolkit";
import { counterSlice } from "./Slices/Counter/counterSlice";

const store = configureStore({
  reducer: {
    counterSlice: counterSlice.reducer,
  },
});

export default store;
