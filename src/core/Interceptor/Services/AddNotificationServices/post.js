import apiClient from "../../interceptor";

export const addNotification = async (data) => {
  return await apiClient.post("/v2/notification/alert/add", data);
};