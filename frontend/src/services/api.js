import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000/api';

export const getMoneyballGems = async () => {
  const res = await axios.get(`${API_BASE}/moneyball`);
  return res.data;
};

export const searchPlayers = async (query) => {
  if (!query || query.length <= 2) return [];
  const res = await axios.get(`${API_BASE}/search`, { params: { q: query } });
  return res.data;
};

export const predictValue = async (payload) => {
  const res = await axios.post(`${API_BASE}/predict`, payload);
  return res.data;
};

export const getDoppelganger = async (query) => {
  if (!query || query.length <= 2) return null;
  const res = await axios.get(`${API_BASE}/doppelganger`, { params: { q: query } });
  return res.data;
};
