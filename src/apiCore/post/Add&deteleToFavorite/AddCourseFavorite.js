import apiClient from "../../BaseUrl";

export const AddCourseFavorite = async (courseId) => {
  const res = await apiClient.post("/Course/AddCourseFavorite", {
    courseId: courseId,
  });
  return res.data;
};
