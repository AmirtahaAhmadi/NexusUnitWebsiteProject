import apiClient from "../../interceptor";

export const getMyCourses = () => {
  return apiClient.get("/SharePanel/GetMyCourses");
};

export const getMyCoursesReserve = () => {
  return apiClient.get("/SharePanel/GetMyCoursesReserve");
};

export const getNews = (pageId = 1) => {
  return apiClient.get("/News", { params: { pageId } });
};