import api from "./axios";

export const getDiscountedProducts = async () => {
  const response = await api.get("/products?discount=true");
  return response.data;
};

export const getProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

export const getSingleProduct = async (id, order = null, campaign = null) => {
  let productUrl = "/products/" + id;
  let orderString = '';
  orderString = order ?  productUrl + "/?order="+ order : productUrl ;
  orderString = campaign ?  orderString + "/?campaign="+ campaign : orderString ;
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

