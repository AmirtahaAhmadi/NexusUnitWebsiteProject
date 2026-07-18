import apiClient from "../../interceptor";

export const getUserAccounts = () => {
  return apiClient.get("/v2/multiAccount/myAccounts");
};
