import apiClient from "../../BaseUrl";

export const DeleteCourseFavorite = async (courseId) => {
  const res = await apiClient.delete("/Course/DeleteCourseFavorite", {
    courseId: courseId,
  });
  return res.data;
};
