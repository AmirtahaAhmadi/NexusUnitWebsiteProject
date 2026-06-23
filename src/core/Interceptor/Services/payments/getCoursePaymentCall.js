import getCoursePayment from "./getCoursePayment";

const getCoursePaymentCall = async (id) => {
  try {
    const res = await getCoursePayment(id);
    console.log("this for getCoursePayment dasd", res);
    return res.data;
  } catch (error) {
    console.error("CoursePayment error:", error);
  }
};

export default getCoursePaymentCall;
