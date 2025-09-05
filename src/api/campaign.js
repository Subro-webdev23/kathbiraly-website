import api from "./axios";

// export const getCampaign = async () => {
//   const response = await api.get("/users");
//   return response.data;
// };

export const createCampaign = async (campaignData) => {
  const response = await api.post("/campaign-responses", campaignData);
  return response.data;
};
