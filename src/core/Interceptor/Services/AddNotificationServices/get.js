import apiClient from "../../interceptor";

export const getMyNoSeenNotifications = async () => {
  return await apiClient.get("/v2/notification/alert/mineNoSeen");
};
