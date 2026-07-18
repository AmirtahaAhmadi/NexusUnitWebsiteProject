import apiClient from "../../interceptor";

export const postAddCourseFavorite = (courseId) => {
  return apiClient.post("/Course/AddCourseFavorite", { courseId: courseId });
};

export const addCourseComment = (courseId, title, describe) => {
  const formData = new FormData();
  formData.append("CourseId", courseId);
  formData.append("Title", title);
  formData.append("Describe", describe);

  return apiClient.post("/Course/AddCommentCourse", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const addCommentLike = (courseCommentId) => {
  return apiClient.post(
    `/Course/AddCourseCommentLike?CourseCommentId=${courseCommentId}`,
  );
};

export const addCommentDissLike = (courseCommentId) => {
  return apiClient.post(
    `/Course/AddCourseCommentDissLike?CourseCommentId=${courseCommentId}`,
  );
};

export const addReplyComment = (courseId, commentId, title, describe) => {
  const formData = new FormData();
  formData.append("CommentId", commentId);
  formData.append("CourseId", courseId);
  formData.append("Title", title);
  formData.append("Describe", describe);

  return apiClient.post("/Course/AddReplyCourseComment", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const getCourseReplyComments = (courseId, commentId) => {
  return apiClient.get(
    `/Course/GetCourseReplyCommnets/${courseId}/${commentId}`,
  );
};