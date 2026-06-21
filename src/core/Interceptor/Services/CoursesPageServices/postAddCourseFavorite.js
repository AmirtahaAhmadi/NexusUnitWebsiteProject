import apiClient from "../../interceptor";

export const postAddCourseFavorite = (courseId) => {
  return apiClient.post("/Course/AddCourseFavorite", { courseId: courseId });
};
export const addCourseComment = (courseId, describe, userId) => {
  return apiClient.post("/Course/AddCommentCourse", {
    courseId: courseId, 
    describe: describe,
    userId: Number(userId),
  });
};
export const addCommentLike = (courseCommandId) => {
  return apiClient.post(`/Course/AddCourseCommentLike?CourseCommandId=${courseCommandId}`);
};

export const addCommentDissLike = (courseCommandId) => {
  return apiClient.post(`/Course/AddCourseCommentDissLike?CourseCommandId=${courseCommandId}`);
};

export const addReplyComment = (commentId, describe) => {
  return apiClient.post("/Course/AddReplyCourseComment", {
    commentId: commentId,
    describe: describe,
  });
};