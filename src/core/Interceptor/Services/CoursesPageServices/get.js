import apiClient from "../../interceptor";

export const getAllTeachers = () => {
  return apiClient.get("/Home/GetTeachers");
};

export const getCurrentUserFavoriteCourses = () => {
  return apiClient.get("/SharePanel/GetMyFavoriteCourses");
};
