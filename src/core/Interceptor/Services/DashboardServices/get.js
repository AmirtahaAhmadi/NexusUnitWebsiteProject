import apiClient from "../../interceptor";

export const getMyCoursesComments = async () => {
  return await apiClient.get("/SharePanel/GetMyCoursesComments");
};
export const getMyNewsComments = async () => {
  return await apiClient.get("/SharePanel/GetMyNewsComments");
};
export const getUserProfileInfo = () => {
  return apiClient.get("/SharePanel/GetProfileInfo");
};
