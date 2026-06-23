import { deleteCourseReserve } from "./DeleteReserveCourse";

export const DeleteReserveCourseCall = async (id) => {
  try {
    const response = await deleteCourseReserve(id);
    ("deleted", response.data);
    return response.data;
  } catch (error) {
    console.log("DeleteReserveCourseCall error", error);
    return false;
  }
};
