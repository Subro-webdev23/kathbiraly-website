import api from "./axios";

export const createOrder = async (data) => {
  const response = await api.post("/orders/confirm", data);
  return response.data;
};
