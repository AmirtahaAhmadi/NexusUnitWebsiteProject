import apiClient from "../Interceptor/interceptor";
export const deletelike = (CourseId) => {
  const formData = new FormData();
  formData.append("CourseFavoriteId", CourseId);

  return apiClient.delete("/Course/DeleteCourseFavorite", {
    data: formData,
  });
};
