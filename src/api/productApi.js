import api from "./axios";

export const getDiscountedProducts = async () => {
  const response = await api.get("/products?discount=true");
  return response.data;
};

export const getProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

export const getSingleProduct = async (id, order = null) => {
  let orderString = order ? "/products/" + id + "/?order="+ order : "/products/" + id ;
  const response = await api.get(orderString);
  return response.data;
};
export const getComboProducts = async () => {
  const response = await api.get("/products?productType=Combo");
  return response.data;
};

export const productSearch = async (searchQuery) => {
  const response = await api.get("/products/search/" + searchQuery);
  return response.data;
};

