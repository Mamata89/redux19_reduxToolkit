import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchData = createAsyncThunk("products", async () => {
  const response = await fetch("https://dummyjson.com/products");
  const responseJson = await response.json();

  return responseJson.products;
});

const initialState = {
  items: [],
  status: undefined,
  error: null,
};

const productsSlice = createSlice({
  name: "productsSlice",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchData.fulfilled, (state, action) => {
      ((state.status = "Succeded"), (state.items = action.payload));
    });
  },
});
export default productsSlice.reducer;
