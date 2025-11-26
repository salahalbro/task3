import { configureStore } from "@reduxjs/toolkit";
import FormReducer from "./formSlice";
const store = configureStore({
  reducer: {
    dataform: FormReducer,
  },
});

export default store;
