import apiClient from "../../interceptor";

export const getStudentUserPayList = (courseId) => {
  return apiClient.get("/CoursePayment/StudentUserPayList", {
    params: {
      CourseId: courseId,
    },
  });
};
