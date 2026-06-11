import { getCurrentUserFavoriteCourses } from "./getmyfavoriteCourse";

export async function getmyfavoritecourseCall(params) {
  try {
    const value = await getCurrentUserFavoriteCourses(params);
    if (value) {
      return value;
    }
  } catch (er) {
    console.error("error", er);
  } finally {
    console.log("done");
  }
}
