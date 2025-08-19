const { createSlice } = require("@reduxjs/toolkit");

const initialState = {
  products: [],
  totalquantity: 0,
  totalprice: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addtocart(state, action) {
      const newitem = action.payload;
      const itemindex = state.products.find((item) => item.id === newitem.id);
      if (itemindex) {
        itemindex.quantity++;
        itemindex.totalprice += newitem.price;
      } else {
        state.products.push({
          id: newitem.id,
          name: newitem.name,
          price: newitem.price,
          quantity: 1,
          totalprice: newitem.price,
          image: newitem.image,
        });
      }
      state.totalprice += newitem.price;
      state.totalquantity++;
    },
    removefromcart(state, action) {
      const id = action.payload;
      const item = state.products.find((item) => item.id === id);
      if (item) {
        state.totalprice -= item.totalprice;
        state.totalquantity -= item.quantity;
        state.products = state.products.filter((item) => item.id != id);
      }
    },
    incrementqty(state, action) {
      const id = action.payload;
      const item = state.products.find((item) => item.id === id);
      if (item) {
        item.quantity++;
        item.total += item.price;
        state.totalquantity++;
        state.totalprice += item.price;
      }
    },
    decrementqty(state, action) {
      const id = action.payload;
      const item = state.products.find((item) => item.id === id);
      if (item && item.quantity > 1) {
        item.quantity--;
        item.total -= item.price;
        state.totalquantity--;
        state.totalprice -= item.price;
      }
    },
  },
});
export const { addtocart, removefromcart, incrementqty, decrementqty } =
  cartSlice.actions;
export default cartSlice.reducer;
