import dashboardReducer, {
  setRealTimeData
} from './dashboardSlice';

describe('dashboardSlice', () => {
  it('should add real-time data', () => {
    const initialState = {
      data: [],
      lastUpdated: null
    };

    const action = setRealTimeData({
      type: 'TEST_EVENT',
      payload: { value: 123 }
    });

    const state = dashboardReducer(initialState, action);

    expect(state.data.length).toBe(1);
    expect(state.data[0].type).toBe('TEST_EVENT');
    expect(state.lastUpdated).not.toBeNull();
  });
});