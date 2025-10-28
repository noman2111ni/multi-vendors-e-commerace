import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/auth";

// 🔑 LOGIN
export const Login = createAsyncThunk(
  "auth/Login",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axios.post(`${API_BASE}/login`, data);

      if (res.data.token) {
        localStorage.setItem("Multitoken", res.data.token);
        localStorage.setItem("Multiuser", JSON.stringify(res.data));
      }

      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Login failed");
    }
  }
);

// 🧾 REGISTER
export const Register = createAsyncThunk(
  "auth/Register",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axios.post(`${API_BASE}/register`, data);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Register failed");
    }
  }
);

// 🖼️ UPDATE PROFILE IMAGE
export const UpdateProfile = createAsyncThunk(
  "auth/UpdateProfile",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("Multitoken");

      // ✅ Correct API route with user ID
      const res = await axios.put(`${API_BASE}/${id}/update`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      // ✅ Update localStorage with new user data
      localStorage.setItem("Multiuser", JSON.stringify(res.data));

      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Update failed");
    }
  }
);

// 🚪 LOGOUT
export const Logout = createAsyncThunk("auth/Logout", async () => {
  localStorage.removeItem("Multitoken");
  localStorage.removeItem("Multiuser");
  return null;
});

// ✅ Safe load user from localStorage
const userFromStorage = localStorage.getItem("Multiuser")
  ? JSON.parse(localStorage.getItem("Multiuser"))
  : null;

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: localStorage.getItem("Multitoken") || null,
    user: userFromStorage,
    loading: false,
    error: null,
  },
  reducers: {
    // 👇 For manual updates (useful for UpdateImages.jsx)
    setUser: (state, action) => {
      state.user = action.payload;
      localStorage.setItem("Multiuser", JSON.stringify(action.payload));
    },
  },
  extraReducers: (builder) => {
    builder
      // 🟢 LOGIN
      .addCase(Login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(Login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.token = action.payload.token;
      })
      .addCase(Login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🟢 REGISTER
      .addCase(Register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(Register.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.token = action.payload.token;
      })
      .addCase(Register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🟢 UPDATE PROFILE
      .addCase(UpdateProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(UpdateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(UpdateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 🚪 LOGOUT
      .addCase(Logout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
      });
  },
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;
