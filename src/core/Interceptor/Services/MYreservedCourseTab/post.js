import apiClient from "../../interceptor";

export const ReserveAdd = (courseId) => {
  return apiClient.post("/CourseReserve/ReserveAdd", {
    courseId: courseId,
  });
};
