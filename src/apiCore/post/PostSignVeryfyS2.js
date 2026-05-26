import apiClient from "../BaseUrl";

export const PostSignVeryfys2 = async (gmail, code) => {
  const res = await apiClient.post("/Sign/VerifyMessage", {
    gmail: gmail,
    verifyCode: code,
  });
  return res.data;
};
