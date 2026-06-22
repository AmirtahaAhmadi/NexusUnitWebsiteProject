import apiclient from "../../interceptor";


export const putUpdateCourseComment = (
  commentId,
  courseId,
  title,
  describe
) => {
  const formData = new FormData();

  formData.append("CommentId", commentId);
  formData.append("CourseId", courseId);
  formData.append("Title", title);
  formData.append("Describe", describe);

  return apiclient.put("/Course/UpdateCourseComment", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};