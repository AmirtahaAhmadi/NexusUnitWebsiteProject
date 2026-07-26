import apiClient from "../../interceptor";

export const getUserAccounts = () => {
  return apiClient.get("/v2/multiAccount/myAccounts");
};

export const getUserDetails = (userId) => {
  return apiClient.get("/User/UserDetails/" + userId);
};
