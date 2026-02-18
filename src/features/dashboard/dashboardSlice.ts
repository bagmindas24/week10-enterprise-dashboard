import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface DashboardItem {
  type: string;
  payload: unknown;
}

interface DashboardState {
  data: DashboardItem[];
  lastUpdated: string | null;
}

const initialState: DashboardState = {
  data: [],
  lastUpdated: null
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setRealTimeData: (state, action: PayloadAction<DashboardItem>) => {
      state.data.push(action.payload);
      state.lastUpdated = new Date().toISOString();
    },
    clearDashboard: (state) => {
      state.data = [];
      state.lastUpdated = null;
    }
  }
});

export const { setRealTimeData, clearDashboard } = dashboardSlice.actions;
export default dashboardSlice.reducer;