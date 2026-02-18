import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'USER';
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  error: null,
  isAuthenticated: false
};

export const login = createAsyncThunk(
  'auth/login',
  async (
    credentials: { email: string; password: string }
  ) => {
    await new Promise((r) => setTimeout(r, 500));

    return {
      token: 'mock-token',
      user: {
        id: '1',
        name: 'John Doe',
        email: credentials.email,
        role: 'ADMIN' as const
      }
    };
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async () => true
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        login.fulfilled,
        (state, action) => {
          state.loading = false;
          state.user = action.payload.user;
          state.token = action.payload.token;
          state.isAuthenticated = true;
        }
      )
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      });
  }
});

export const { clearAuthError } =
  authSlice.actions;

export default authSlice.reducer;