import { configureStore } from "@reduxjs/toolkit";
import { getAllProductsReducer } from "../slices/GetAllProducts";
import cartReducer from "../slices/cartSlice";
const store = configureStore({
    reducer: {
        products: getAllProductsReducer,
        cart: cartReducer,
    },
});
export { store };
  