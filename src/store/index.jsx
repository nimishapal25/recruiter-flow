import { configureStore } from "@reduxjs/toolkit";
import boxReducer from "./boxFormDataSlice";

export const store = configureStore({
  reducer: {
    boxData: boxReducer,
  },
});