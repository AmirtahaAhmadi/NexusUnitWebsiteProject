import { deleteCourseFavorite } from "../core/deleteCourseFavorite/DeleteCourseFavorite";

export const DeleteCourseFavoritecall = async (favoriteId) => {
  try {
    const response = await deleteCourseFavorite(favoriteId);

    if (response.data.success === true) {
      console.log("deleted:", response.data);
      return false;
    }
  } catch (error) {
    if (error.response) {
      console.log("Error Data:", error.response.data);
      alert(error.response.data.message);
    } else if (error.request) {
      alert("server connection error");
    } else {
      console.error(error);
    }
  } finally {
    console.log("tamam shod");
  }
};
