import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000/api/cart/";

// 🔹 Add item to cart
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ userId, productId, quantity = 1 }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("Multitoken");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const response = await axios.post(
        `${API_URL}add`,
        { userId, productId, quantity },
        config
      );
      return response.data; // Expected: { items: [...] }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to add item to cart"
      );
    }
  }
);
// 🔹 Fetch all cart items
export const fetchCartItems = createAsyncThunk(
  "cart/fetchCartItems",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("Multitoken");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const response = await axios.get(API_URL, config);
      return response.data; // Expected: { items: [...] }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch cart items"
      );
    }
  }
);
// 🔹 Update item quantity
export const updateCartItem = createAsyncThunk(
  "cart/updateCartItem",
  async ({ userId, productId, quantity }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("Multitoken");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const response = await axios.put(
        `${API_URL}update/${productId}`,
        { userId, quantity },
        config
      );

      return response.data; // Expected: { product, quantity }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update cart item"
      );
    }
  }
);

// 🔹 Remove item
export const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async ({ userId, productId }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("Multitoken");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const response = await axios.delete(`${API_URL}remove/${productId}`, {
        ...config,
        data: { userId, productId },
      });

      return response.data; // Expected: { items: [...] }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to remove item from cart"
      );
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    loading: false,
    error: null,
    success: false,
  },
  reducers: {
    clearCart: (state) => {
      state.items = [];
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🔸 Add to Cart
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.items = action.payload.items || action.payload || [];
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔸 Fetch Cart Items
      .addCase(fetchCartItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCartItems.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || action.payload || [];
      })
      .addCase(fetchCartItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔸 Update Cart Item
      .addCase(updateCartItem.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        const updated = action.payload;
        const index = state.items.findIndex(
          (i) => i.product._id === updated.productId
        );
        if (index !== -1) {
          state.items[index].quantity = updated.quantity;
        }
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🔸 Remove from Cart
      .addCase(removeFromCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || [];
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCart } = cartSlice.actions;
export default cartSlice.reducer;
