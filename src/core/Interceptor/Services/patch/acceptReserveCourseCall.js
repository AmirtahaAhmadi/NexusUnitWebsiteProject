import acceptReserveCourse from "./acceptReserveCourse";

const acceptReserveCourseCall = async (reserveData) => {
  try {
    const result = await acceptReserveCourse(reserveData);
    console.log("sad", result.data);
    return result.data;
  } catch (error) {
    console.log("handleSendReserveToCourse error:", error);
    return false;
  }
};

export default acceptReserveCourseCall;
