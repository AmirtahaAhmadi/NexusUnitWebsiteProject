import apiClient from "../../interceptor";

export const deleteCourseReserve = (id) => {
  return apiClient.delete("/CourseReserve", {
    data: {
      id: id,
    },
  });
};
