import api from "./axios";

export const campaignsData = async (params) => {
  const response = await api.get("/campaigns", { params });
  return response.data;
};
