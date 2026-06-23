import { AddCardToFavorites } from "./AddCardToFavorites";
import { DeleteCourseFavoritecall } from "./DeleteCourseFavoritecall";
import isAuthenticated from "../StatusChecking/AuthenticationStatus";
import { useNavigate } from "react-router-dom";
export const Togglefavorite = async (
  e,
  courseId,
  favOrNot,
  loaded,
  setfavOrNot,
  setloaded,
  nav,
) => {
  e.stopPropagation();
  if (!loaded) return;
  if (!isAuthenticated()) {
    nav("/auth");
  }
  if (!favOrNot) {
    const res = await AddCardToFavorites(courseId);
    console.log(res);
    if (res.success == false && !isAuthenticated()) {
      nav("/auth");
    }
    setfavOrNot(res);
    setloaded(false);
  } else {
    const res = await DeleteCourseFavoritecall(favOrNot.favoriteId);
    setfavOrNot(res);
    setloaded(false);
  }
};
