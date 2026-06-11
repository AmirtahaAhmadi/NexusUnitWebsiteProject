import apiClient from "../../interceptor";

export const addCourseDislike = (courseId) => {
  return apiClient.post("Course/AddCourseDissLike", {
    courseId,
  });
};
