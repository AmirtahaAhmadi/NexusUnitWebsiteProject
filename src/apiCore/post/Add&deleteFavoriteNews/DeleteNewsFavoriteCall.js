import { DeleteFavoriteNews } from "./DeleteNewsFavorite";

export const DeleteFavoriteNewsCall = async (favoriteId) => {
  try {
    const response = await DeleteFavoriteNews(favoriteId);
    console.log("delete response:", response);
    return response;
  } catch (error) {
    if (error.response) {
      console.log("Error Data:", error.response.data);
      return error.response.data;
    } else if (error.request) {
      console.log("server connection error");
    } else {
      console.error(error);
    }
  }
};
