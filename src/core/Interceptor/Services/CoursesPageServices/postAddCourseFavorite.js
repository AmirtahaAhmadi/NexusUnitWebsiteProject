import apiClient from "../../interceptor";

export const postAddCourseFavorite = (courseId) => {
  return apiClient.post("/Course/AddCourseFavorite", { courseId: courseId });
};
