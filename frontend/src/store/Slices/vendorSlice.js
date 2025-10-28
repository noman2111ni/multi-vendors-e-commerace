import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const API_URL = "http://localhost:5000/api/vendors";
// ✅ Fetch vendors
export const fetchVendors = createAsyncThunk(
  "vendor/fetchVendors",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("Multitoken")}`,
        },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);
// ✅ Approve vendor
export const approveVendor = createAsyncThunk(
  "vendor/approveVendor",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.patch(
        `${API_URL}/${id}/approve`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("Multitoken")}`,
          },
        }
      );
      console.log(res);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);
// Redux slice
export const rejectVendor = createAsyncThunk(
  "vendor/reject",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.patch(
        `${API_URL}/${id}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("Multitoken")}`,
          },
        }
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);
// delete slice
export const deleteVendor = createAsyncThunk(
  "vendor/delete",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.delete(`${API_URL}/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("Multitoken")}`,
        },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response.data.message);
    }
  }
);
const vendorSlice = createSlice({
  name: "vendor",
  initialState: {
    vendors: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchVendors.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchVendors.fulfilled, (state, action) => {
        state.loading = false;
        state.vendors = action.payload;
      })
      .addCase(fetchVendors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(approveVendor.pending, (state) => {
        state.loading = true;
      })
      .addCase(approveVendor.fulfilled, (state, action) => {
        state.loading = false;
        state.vendors = state.vendors.map((v) =>
          v._id === action.payload._id ? action.payload : v
        );
      })
      .addCase(approveVendor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export default vendorSlice.reducer;
