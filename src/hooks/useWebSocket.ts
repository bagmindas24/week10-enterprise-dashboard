import { useEffect, useRef, useCallback } from 'react';
import WebSocketService from '../services/websocket/WebSocketService';
import { useAppDispatch } from '../app/hooks/useAppDispatch';
import { setRealTimeData } from '../features/dashboard/dashboardSlice';

export const useWebSocket = (url: string) => {
  const dispatch = useAppDispatch();
  const wsRef = useRef<WebSocketService | null>(null);

  const handleMessage = useCallback(
    (data: { type: string; payload: unknown }) => {
      dispatch(setRealTimeData(data));
    },
    [dispatch]
  );

  useEffect(() => {
    wsRef.current = new WebSocketService(url, handleMessage);
    wsRef.current.connect();

    return () => {
      wsRef.current?.disconnect();
    };
  }, [url, handleMessage]);
};