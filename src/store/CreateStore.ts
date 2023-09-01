import { configureStore } from "@reduxjs/toolkit";
import global from './global'


 const store = configureStore({
  reducer: {
    global
  }
});

export type RootStateI = ReturnType<typeof store.getState>
export default store;