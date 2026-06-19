import apiClient from "../../../core/Interceptor/interceptor";

export const GetMyFavoriteNews = async () => {
  const res = await apiClient.get("/SharePanel/GetMyFavoriteNews");

  return res.data;
};
