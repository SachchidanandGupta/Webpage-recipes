import { createSlice } from "@reduxjs/toolkit";

export const themeSlice = createSlice({
  name: "theme",
  initialState: {
    value: "dark",
  },
  reducers: {
    brightTheme: (state) => {
      state.value = "bright";
    },
    darkTheme :(state) => {
        state.value = "dark";
    }
  },
});


export const {brightTheme,darkTheme} = themeSlice.actions;

export default themeSlice.reducer;