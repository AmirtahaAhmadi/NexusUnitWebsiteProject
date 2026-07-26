import apiClient from "../../interceptor";

export const getAllTeachers = () => {
  return apiClient.get("/Home/GetTeachers");
};

export const getAllCourseLevels = () => {
  return apiClient.get("/CourseLevel/GetAllCourseLevel");
};

export const getCurrentUserFavoriteCourses = () => {
  return apiClient.get("/SharePanel/GetMyFavoriteCourses");
};
