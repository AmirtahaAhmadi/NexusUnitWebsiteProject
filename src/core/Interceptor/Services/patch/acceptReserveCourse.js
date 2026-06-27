import apiClient from "../../interceptor";

const acceptReserveCourse = (data) => {
  return apiClient.post("/CourseReserve/SendReserveToCourse", data);
};

export default acceptReserveCourse;
