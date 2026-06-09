import apiClient from "../../interceptor";

export const GetCommentsByID = (CourseId) => {
  return apiClient.get(`/Course/GetCourseCommnets/${CourseId}`);
};
