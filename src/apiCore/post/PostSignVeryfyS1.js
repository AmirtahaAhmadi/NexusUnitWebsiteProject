import apiClient from "../BaseUrl";

export const PostSignVeryfys1 = async (phoneOrGmail) => {
  const res = await apiClient.post("/Sign/SendVerifyMessage", {
    gmail: phoneOrGmail,
  });
  return res.data;
};
