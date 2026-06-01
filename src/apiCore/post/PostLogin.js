import apiClient from "../BaseUrl";

export const Login = async (phoneOrGmail, password, rememberMe) => {
  const res = await apiClient.post("/Sign/Login", {
    phoneOrGmail,
    password,
    rememberMe,
  });
  return res.data;
};
