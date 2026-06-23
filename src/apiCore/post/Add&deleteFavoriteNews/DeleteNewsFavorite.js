import apiClient from "../../../core/Interceptor/interceptor";

export const DeleteFavoriteNews = async (favoriteId) => {
  return await apiClient.delete("/News/DeleteFavoriteNews", {
    data: {
      deleteEntityId: favoriteId,
    },
  });
};
