import apiClient from "../../interceptor";

export const postAddCourseFavorite = (courseId) => {
  return apiClient.post("/Course/AddCourseFavorite", { courseId: courseId });
};

export const addCourseComment = (courseId, describe, userId) => {
  return apiClient.post("/Course/AddCommentCourse", {
    courseId: Number(courseId),
    describe: describe,
    userId: Number(userId),
  });
};