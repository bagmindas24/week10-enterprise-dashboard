import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface Notification {
  id: string;
  message: string;
  read: boolean;
}

interface NotificationState {
  items: Notification[];
}

const initialState: NotificationState = {
  items: []
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (
      state,
      action: PayloadAction<Notification>
    ) => {
      state.items.push(action.payload);
    },
    markAsRead: (
      state,
      action: PayloadAction<string>
    ) => {
      const n = state.items.find(
        (i) => i.id === action.payload
      );
      if (n) n.read = true;
    }
  }
});

export const { addNotification, markAsRead } =
  notificationSlice.actions;

export default notificationSlice.reducer;