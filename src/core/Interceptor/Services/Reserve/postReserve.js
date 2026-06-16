import apiClient from "../../interceptor";

export const postReserveAdd = (courseId) => {
  return apiClient.post("/CourseReserve/ReserveAdd", {
    courseId: courseId,
  });
};
