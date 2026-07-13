import apiClient from "../../interceptor";

export const postAddAccount = (phoneOrGmail, password) => {
  return apiClient.post("/v2/multiAccount/addAccount", {
    phoneOrGmail: phoneOrGmail,
    password: password,
    rememberMe: true,
  });
};
