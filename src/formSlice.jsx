import { createSlice } from "@reduxjs/toolkit";
const saveform = JSON.parse(localStorage.getItem("form")) || {
  fname: "",
  lname: "",
  phone: "",
  address: "",
};
const formSlice = createSlice({
  name: "dataform",
  initialState: saveform,
  reducers: {
    updateform: (state, action) => {
      Object.assign(state, action.payload);
      localStorage.setItem("form", JSON.stringify(state));
    },
  },
});

export const { updateform } = formSlice.actions;
export default formSlice.reducer;
