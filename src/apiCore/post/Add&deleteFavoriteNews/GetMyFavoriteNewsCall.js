import { GetMyFavoriteNews } from "./GetMyFavoriteNews";

export const GetMyfavoriteNewsCall = async () => {
  try {
    const response = await GetMyFavoriteNews();
    console.log("reponse", response.myFavoriteNews);
    return response.myFavoriteNews;
  } catch (error) {
    console.error(error);
  }
};
