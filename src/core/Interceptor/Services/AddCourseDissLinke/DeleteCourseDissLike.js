import apiClient from "../../interceptor";
export const DeleteCourseDissLike = (userDissLikeId) => {
  const formData = new FormData();
  formData.append("CourseDissLikeId", userDissLikeId);

  return apiClient.delete("/Course/DeleteCourseDissLike", {
    data: formData,
  });
};
