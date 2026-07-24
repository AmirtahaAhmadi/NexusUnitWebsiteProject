import apiClient from "../../interceptor";

export const getCourseById = (id) => {
  return apiClient.get("/Home/GetCourseDetails", {
    params: {
      CourseId: id,
    },
  });
};