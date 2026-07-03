import apiClient from "../../interceptor";

export const postLogin = (phoneOrGmail, password, rememberMe) => {
  return apiClient.post("/Sign/Login", {
    phoneOrGmail: phoneOrGmail,
    password: password,
    rememberMe: rememberMe,
  });
};

export const postTwoStepAuth = (code, phoneOrGmail) => {
  return apiClient.post("/Sign/LoginTelegram/" + code + "/" + phoneOrGmail, {
    code: code,
    phoneOrGmail: phoneOrGmail,
  });
};

export const postRegister = (password, gmail, phoneNumber) => {
  return apiClient.post("/Sign/Register", {
    password: password,
    gmail: gmail,
    phoneNumber: phoneNumber,
  });
};

export const postSendVerifyMessage = (gmail) => {
  return apiClient.post("/Sign/SendVerifyMessage", { gmail: gmail });
};

export const postVerifyMessage = (gmail, verifyCode) => {
  return apiClient.post("/Sign/VerifyMessage", {
    gmail: gmail,
    verifyCode: verifyCode,
  });
};

export const postForgetPassword = (email, thatUrl) => {
  return apiClient.post("/Sign/ForgetPassword", {
    email: email,
    baseUrl: thatUrl,
  });
};
export const postResetPassword = (gmail, newPassword, resetValue) => {
  return apiClient.post("/Sign/Reset", {
    gmail: gmail,
    newPassword: newPassword,
    resetValue: resetValue,
  });
};

export const AddCourseFavorite = (courseId) => {
  return apiClient.post("/Course/AddCourseFavorite", {
    courseId: courseId,
  });
};
