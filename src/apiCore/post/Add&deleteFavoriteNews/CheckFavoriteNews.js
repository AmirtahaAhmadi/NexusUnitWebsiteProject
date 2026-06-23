import { GetMyfavoriteNewsCall } from "./GetMyFavoriteNewsCall";

export async function CheckFavoriteNews(id) {
  try {
    const value = await GetMyfavoriteNewsCall();

    if (value) {
      console.log("good", value);

      const favoriteNews = value;

      const checkfav = favoriteNews.find((el) => el.newsId === id);

      if (checkfav) {
        console.log("checkfav true", checkfav);
        return checkfav;
      } else {
        console.log("checkFavorite false");
        return false;
      }
    }
  } catch (er) {
    console.error("error", er);
  } finally {
    console.log("done");
  }
}
