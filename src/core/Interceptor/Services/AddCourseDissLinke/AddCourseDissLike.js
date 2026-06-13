import apiClient from "../../interceptor";

export const AddCourseDissLike = async (courseId) => {
  return apiClient.post("/Course/AddCourseDissLike", null, {
    params: {
      CourseId: courseId,
    },
  });
};
