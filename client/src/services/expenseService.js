import api from "./api";

export const getExpenseSummary = async () => {
  const response = await api.get("/expenses");
  return response.data;
};