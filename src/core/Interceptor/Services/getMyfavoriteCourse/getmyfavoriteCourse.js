import apiClient from "../../interceptor";

export const getCurrentUserFavoriteCourses = () => {
  return apiClient.get("/SharePanel/GetMyFavoriteCourses");
};
