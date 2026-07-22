import apiClient from "../../interceptor";

export const seenNotification = async (id) => {
  return await apiClient.patch(`/v2/notification/alert/see/${id}`);
};