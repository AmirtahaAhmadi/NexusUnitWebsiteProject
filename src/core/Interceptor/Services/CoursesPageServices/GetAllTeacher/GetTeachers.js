import apiClient from "../../../interceptor";

export const getAllTeachers = () => {
  return apiClient.get("/Home/GetTeachers");
};
