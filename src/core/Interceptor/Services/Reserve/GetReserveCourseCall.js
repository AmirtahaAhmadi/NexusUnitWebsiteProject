import { GetMyCoursesReserve } from "./GetMyCoursesReserve";

export const GetReserveCourseCall = async () => {
  try {
    const response = await GetMyCoursesReserve();
    console.log("reserved respons", response.data);
    return response.data;
  } catch (error) {
    console.log("error", error);
    return false;
  }
};
