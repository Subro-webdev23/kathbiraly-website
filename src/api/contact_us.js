import api from "./axios";

export const createContact = async (contactData) => {
  const response = await api.post("/contact", contactData);
  return response.data;
};
