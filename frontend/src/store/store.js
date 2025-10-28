import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Slices/authSlice";
import vendorReducer from "./Slices/vendorSlice";
import customerReducer from "./Slices/customerSlice";
import productReducer from "./Slices/productSlice";
import cartReducer from "./Slices/cartSlice";
import orderReducer from "./Slices/orderSlice";
import notificationReducer from "./Slices/notificationSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    vendor: vendorReducer,
    customer: customerReducer,
    product: productReducer,
    cart: cartReducer,
    orders: orderReducer,
    notification: notificationReducer,
  },
});

export default store;
