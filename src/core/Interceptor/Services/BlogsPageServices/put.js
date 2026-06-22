import apiClient from "../../interceptor";

export const updateNewsComment = (data) => {
  return apiClient.put("/News/UpdateNewsComment", data);
};