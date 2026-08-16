import axiosInstance from './axiosInstance';
import type { TickerItem, TickerItemPayload } from '../types/ticker';

export const getActiveTickers = async (): Promise<TickerItem[]> => {
  const res = await axiosInstance.get('/tickers');
  return res.data;
};

export const getAllTickers = async (): Promise<TickerItem[]> => {
  const res = await axiosInstance.get('/tickers/admin');
  return res.data;
};

export const createTicker = async (payload: TickerItemPayload): Promise<TickerItem> => {
  const res = await axiosInstance.post('/tickers', payload);
  return res.data;
};

export const updateTicker = async (id: string, payload: Partial<TickerItemPayload>): Promise<TickerItem> => {
  const res = await axiosInstance.put(`/tickers/${id}`, payload);
  return res.data;
};

export const toggleTickerStatus = async (id: string): Promise<TickerItem> => {
  const res = await axiosInstance.put(`/tickers/${id}/toggle`);
  return res.data;
};

export const deleteTicker = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/tickers/${id}`);
};
