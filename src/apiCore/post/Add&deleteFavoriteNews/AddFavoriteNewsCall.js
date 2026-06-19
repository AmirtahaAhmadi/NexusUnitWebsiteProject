import { AddnewsFavorite } from "./AddnewsFavorite";

export const AddFavoriteNewsCall = async (newsID) => {
  try {
    const response = await AddnewsFavorite(newsID);

    console.log("API response:", response);

    if (response.success == true) {
      console.log("favorite added:", response.data);
      return true;
    }
  } catch (error) {
    if (error.response) {
      console.log("Error Data:", error.response.data);
      return false;
    } else if (error.request) {
      console.log("Server connection error");
      return false;
    } else {
      console.error(error);
      return false;
    }
  }
};
