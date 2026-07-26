import apiClient from "../../interceptor";

export const deleteProfileImage = (imageId) => {
  const formData = new FormData();
  formData.append("DeleteEntityId", imageId);
  return apiClient.delete("/SharePanel/DeleteProfileImage", { data: formData });
};
