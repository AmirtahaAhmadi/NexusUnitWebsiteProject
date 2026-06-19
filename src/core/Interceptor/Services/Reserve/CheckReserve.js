import { GetMyCoursesReserve } from "./GetMyCoursesReserve";

export async function CheckReserve(id) {
  try {
    const value = await GetMyCoursesReserve(id);
    if (value) {
      console.log("good", value.data);
      const favoritecourses = value.data;
      const checkfav = favoritecourses.find((el) => el.courseId === id);
      console.log("compare", id, checkfav);
      if (checkfav) {
        console.log("checkfav true", checkfav);
        return checkfav.id;
      } else {
        console.log("checkFavorite false", value.data);
        return false;
      }
    }
  } catch (er) {
    console.error("error", er);
  } finally {
    // console.log("done");
  }
}
