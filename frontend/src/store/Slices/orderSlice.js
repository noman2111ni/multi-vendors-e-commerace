import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000/api/orders";

// ============================
// 1️⃣ Place Order (Customer)
// ============================
export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async ({ token, customerDetails }, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(
        `${API_URL}/place`,
        { customerDetails },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ============================
// 2️⃣ Get My Orders (Customer)
// ============================
export const getMyOrders = createAsyncThunk(
  "orders/getMyOrders",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("Multitoken");
      const { data } = await axios.get(`${API_URL}/my-orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ============================
// 3️⃣ Get All Orders (Admin + Vendor)
// ============================
export const getAllOrders = createAsyncThunk(
  "orders/getAllOrders",
  async ({ token, role, page = 1, limit = 20 }, { rejectWithValue }) => {
    try {
      const endpoint =
        role === "admin"
          ? `${API_URL}/admin/orders?page=${page}&limit=${limit}`
          : `${API_URL}/vendor/orders?page=${page}&limit=${limit}`;

      const { data } = await axios.get(endpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ============================
// 4️⃣ Update Order Status (Admin + Vendor)
// ============================
export const updateOrderStatus = createAsyncThunk(
  "orders/updateOrderStatus",
  async ({ token, orderId, status, role }, { rejectWithValue }) => {
    try {
      const endpoint =
        role === "admin"
          ? `${API_URL}/admin/order/${orderId}/status`
          : `${API_URL}/vendor/order/${orderId}/status`;

      const { data } = await axios.put(
        endpoint,
        { status },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ============================
// 5️⃣ Delete Order (Admin Only)
// ============================
export const deleteOrder = createAsyncThunk(
  "orders/deleteOrder",
  async ({ token, id }, { rejectWithValue }) => {
    try {
      const { data } = await axios.delete(`${API_URL}/admin/order/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// ============================
// 🧩 Slice
// ============================
const orderSlice = createSlice({
  name: "orders",
  initialState: {
    loading: false,
    orders: [],
    totalOrders: 0,
    successMessage: "",
    errorMessage: "",
  },
  reducers: {
    clearMessages: (state) => {
      state.successMessage = "";
      state.errorMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      // Place Order
      .addCase(placeOrder.pending, (state) => {
        state.loading = true;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message || "Order placed!";
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.errorMessage =
          action.payload?.message || "Failed to place order!";
      })

      // Get My Orders
      .addCase(getMyOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMyOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(getMyOrders.rejected, (state, action) => {
        state.loading = false;
        state.errorMessage =
          action.payload?.message || "Failed to fetch your orders!";
      })

      // Get All Orders (Admin/Vendor)
      .addCase(getAllOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload.orders || action.payload;
        state.totalOrders = action.payload.totalOrders || 0;
      })
      .addCase(getAllOrders.rejected, (state, action) => {
        state.loading = false;
        state.errorMessage =
          action.payload?.message || "Failed to fetch all orders!";
      })

      // ✅ Update Order (Instant frontend update)
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const updatedOrder = action.payload?.order;
        if (!updatedOrder) return;

        const index = state.orders.findIndex(
          (order) => order._id === updatedOrder._id
        );
        if (index !== -1) {
          state.orders[index] = updatedOrder;
        } else {
          state.orders.unshift(updatedOrder);
        }

        state.successMessage = "Order status updated!";
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.errorMessage =
          action.payload?.message || "Failed to update order!";
      })

      // Delete Order
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.orders = state.orders.filter(
          (order) => order._id !== action.meta.arg.id
        );
        state.successMessage = "Order deleted successfully!";
      });
  },
});

export const { clearMessages } = orderSlice.actions;
export default orderSlice.reducer;
