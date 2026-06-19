import { GetMyCoursesReserve } from "./GetMyCoursesReserve";

export const GetReserveCourseCall = async () => {
  try {
    const response = await GetMyCoursesReserve();
    return response.data;
  } catch (error) {
    console.log("error", error);
    return false;
  }
};
