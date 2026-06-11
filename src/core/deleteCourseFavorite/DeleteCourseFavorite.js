import apiClient from "../Interceptor/interceptor";
export const deleteCourseFavorite = (CourseFavoriteId) => {
  const formData = new FormData();
  formData.append("CourseFavoriteId", CourseFavoriteId);

  return apiClient.delete("/Course/DeleteCourseFavorite", {
    data: formData,
  });
};
