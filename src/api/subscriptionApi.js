import api from "./axios";

export const subscriptions = async (email) => {
    const response = await api.post("/subscriptions", email);
    return response.data;
};