import axios from "axios";

export const socketUrl = "http://localhost:5000";

const api = axios.create({
  baseURL: `${socketUrl}/api`,
});

export const runPrediction = async (features) => {
  const { data } = await api.post("/prediction/run", { features });
  return data;
};

export const fetchPredictionHistory = async () => {
  const { data } = await api.get("/prediction/history");
  return data?.history || [];
};

export default api;
