import api from "./axios";

export const getCategories = async () => {
  const response = await api.get("/categories");
  return response.data;
};
export const getCategory = async (category) => {
  const response = await api.get(`/products/category-search/${category}`);
  return response.data;
};
export const getCategoryWomen = async () => {
  const response = await api.get(`/products/category-search/women`);
  return response.data;
};
export const getCategoryMen = async () => {
  const response = await api.get(`/products/category-search/men`);
  return response.data;
};

