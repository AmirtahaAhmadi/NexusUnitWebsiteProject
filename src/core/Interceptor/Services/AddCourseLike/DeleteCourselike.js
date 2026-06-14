import apiClient from "../../interceptor";

export const DeleteCourseLike = (courseLikeId) => {
  const formData = new FormData();
  formData.append("CourseLikeId", courseLikeId);

  return apiClient.delete("/Course/DeleteCourseLike", {
    data: formData,
  });
};
