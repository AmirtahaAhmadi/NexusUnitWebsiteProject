import apiClient from "../../interceptor";

export const postAddProfileImage = (imageAddress) => {
  const formData = new FormData();
  formData.append("formFile", imageAddress);
  return apiClient.post("/SharePanel/AddProfileImage", formData);
};

export const postSelectProfileImage = (imageId) => {
  const formData = new FormData();
  formData.append("ImageId", imageId);
  return apiClient.post("/SharePanel/SelectProfileImage", formData);
};

export const postChangePassword = (oldPassword, newPassword) => {
  return apiClient.post("/SharePanel/ChangePassword", {
    oldPassword: oldPassword,
    newPassword: newPassword,
  });
};
