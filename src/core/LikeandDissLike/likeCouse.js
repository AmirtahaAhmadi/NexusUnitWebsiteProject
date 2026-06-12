import apiClient from "../Interceptor/interceptor";

export const postAddCourseLike = (courseId) => {
  return apiClient.post("/Course/AddCourseLike", { courseId });
};
