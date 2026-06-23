import { getCurrentUserFavoriteCourses } from "../Services/getMyfavoriteCourse/getmyfavoriteCourse";

export async function callmyFavoriteCourses(id) {
  try {
    const value = await getCurrentUserFavoriteCourses(id);
    if (value) {
      // console.log("good", value.data.favoriteCourseDto);
      const favoritecourses = value.data.favoriteCourseDto;
      const checkfav = favoritecourses.find((el) => el.courseId === id);
      if (checkfav) {
        // console.log("checkfav true", checkfav);
        return checkfav;
      } else {
        // console.log("checkFavorite false");
        return false;
      }
    }
  } catch (er) {
    console.error("error", er);
  } finally {
    // console.log("done");
  }
}
