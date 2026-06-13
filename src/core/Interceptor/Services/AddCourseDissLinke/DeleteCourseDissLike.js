import apiClient from "../../interceptor";
export const DeleteCourseDissLike = (CourseId) => {
  const formData = new FormData();
  formData.append("CourseFavoriteId", CourseId);

  return apiClient.delete("/Course/DeleteCourseFavorite", {
    data: formData,
  });
};
