import apiClient from "../BaseUrl";

export const PostSignVeryfys3 = async (gmail, password, phoneNumber) => {
  const res = await apiClient.post("/Sign/Register", {
    gmail: gmail,
    password: password,
    phoneNumber: phoneNumber,
  });
  return res.data;
};
