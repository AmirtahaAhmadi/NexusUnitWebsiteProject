import apiClient from "../../interceptor";

export const GetMyCoursesReserve = () => {
  return apiClient.get("/SharePanel/GetMyCoursesReserve");
};
