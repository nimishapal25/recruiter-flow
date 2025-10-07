import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  boxData: JSON.parse(localStorage.getItem("boxData")) || [],
};

const boxFormDataSlice = createSlice({
  name: "boxData",
  initialState,
  reducers: {
    addBox: (state, action) => {
      state.boxData.push(action.payload);
      localStorage.setItem("boxData", JSON.stringify(state.boxData));
    },
  },
});

export const { addBox } = boxFormDataSlice.actions;
export default boxFormDataSlice.reducer;
