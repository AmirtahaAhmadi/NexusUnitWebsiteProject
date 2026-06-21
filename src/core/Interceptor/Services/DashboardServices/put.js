import apiClient from "../../interceptor";

export const putUpdateUserProfileInfo = (
  lName,
  fName,
  userAbout,
  linkdinProfile,
  telegramLink,
  homeAdderess,
  nationalCode,
  gender,
  birthDay,
  latitude,
  longitude,
) => {
  const formData = new FormData();
  formData.append("LName", lName);
  formData.append("FName", fName);
  formData.append("UserAbout", userAbout);
  formData.append("LinkdinProfile", linkdinProfile);
  formData.append("TelegramLink", telegramLink);
  formData.append("ReCeiveMessageEvent", true);
  formData.append("HomeAdderess", homeAdderess);
  formData.append("NationalCode", nationalCode);
  formData.append("Gender", gender);
  formData.append("BirthDay", birthDay);
  formData.append("Latitude", latitude);
  formData.append("Longitude", longitude);
  return apiClient.put("/SharePanel/UpdateProfileInfo", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const putEditSecurity = (
  twoStepAuth,
  recoveryEmail,
  telegramUsername,
) => {
  return apiClient.put("/SharePanel/EditSecurity", {
    twoStepAuth: twoStepAuth,
    recoveryEmail: recoveryEmail,
    telegramUsername: telegramUsername,
  });
};
