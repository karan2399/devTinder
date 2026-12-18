import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../slices/userSlice";

const appStore = configureStore({
  name: "user",
  reducer: {
    user: userReducer,
  },
});

export default appStore;
