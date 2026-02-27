import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  // value: 0,
  // items: [],.
  items: localStorage.getItem("cart")
    ? JSON.parse(localStorage.getItem("cart"))
    : [],
};

const addToCart = createSlice({
  name: "cart",
  initialState,
  // reducers: {
  //   addToItem: (state) => {
  //     state.value += 1;
  //   },
  //   removeFromItem: (state) => {
  //     {
  //       if (state.value > 0) {
  //         state.value -= 1;
  //       }
  //     }
  //   },
  //   clearAllItem: (state) => {
  //     state.value = 0;
  //   },
  // },

  reducers: {
    addToItem: (state, action) => {
      console.log("action", action.payload);
      state.items.push(action.payload);
      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    removeFromItem: (state, action) => {
      // {
      //   if (state.value > 0) {
      //     state.value -= 1;
      //   }
      // }

      const cartData = state.items.filter(
        (item) => item.id != action.payload.id,
      );

      state.items = cartData;
      localStorage.setItem("cart", JSON.stringify(cartData));
    },
    clearAllItem: (state) => {
      // state.value = 0;
      state.items = [];
    },
  },
});

export const { addToItem, removeFromItem, clearAllItem } = addToCart.actions;
export default addToCart.reducer;
