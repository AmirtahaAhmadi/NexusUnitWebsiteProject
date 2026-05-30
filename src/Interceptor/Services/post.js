import itApiClient from "../interceptor";


export const postLogin = (phoneOrGmail, password, rememberMe) => {
  return itApiClient.post("/Sign/Login", {
    phoneOrGmail: phoneOrGmail,
    password: password,
    rememberMe: rememberMe,
  });
};
export const postRegister = (password, gmail, phoneNumber) => {
  return itApiClient.post("/Sign/Register", {
    password: password,
    gmail: gmail,
    phoneNumber: phoneNumber,
  });
};

export const postSendVerifyMessage = (gmail) => {
  return itApiClient.post("/Sign/SendVerifyMessage", { gmail: gmail });
};

export const postVerifyMessage = (gmail, verifyCode) => {
  return itApiClient.post("/Sign/VerifyMessage", {
    gmail: gmail,
    verifyCode: verifyCode,
  });
};

export const postForgetPassword = (email, thatUrl) => {
  return itApiClient.post("/Sign/ForgetPassword", {
    email: email,
    baseUrl: thatUrl,
  });
};
export const postResetPassword = (gmail, newPassword, resetValue) => {
  return itApiClient.post("/Sign/Reset", {
    gmail: gmail,
    newPassword: newPassword,
    resetValue: resetValue,
  });
};

export const AddCourseFavorite = (courseId) => {
  return itApiClient.post("/Course/AddCourseFavorite", {
  courseId:courseId,
  });
};

