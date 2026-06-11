import { AddCardToFavorites } from "./AddCardToFavorites";
import { DeleteCourseFavoritecall } from "./DeleteCourseFavoritecall";

export const Togglefavorite = async (
  e,
  courseId,
  favOrNot,
  loaded,
  setfavOrNot,
  setloaded,
) => {
  e.stopPropagation();
  e.preventDefault();

  if (!loaded) return;

  if (!favOrNot) {
    const res = await AddCardToFavorites(courseId);
    setfavOrNot(res);
    setloaded(false);
  } else {
    const res = await DeleteCourseFavoritecall(favOrNot.favoriteId);
    setfavOrNot(res);
    setloaded(false);
  }
};
