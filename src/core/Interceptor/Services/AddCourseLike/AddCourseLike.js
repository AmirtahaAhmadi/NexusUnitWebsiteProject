import apiClient from "../../interceptor";

export const AddCourseLike = async (courseId) => {
  return apiClient.post("/Course/AddCourseLike", null, {
    params: {
      CourseId: courseId,
    },
  });
};
